# A17 Termux SSH bridge for GitHub Actions

This bridge is deliberately manual-dispatch and read-only. It joins a GitHub-hosted runner to the same Tailscale network as the Samsung A17, authenticates to Termux with a dedicated SSH key, pins the Termux host key, and performs a small census of the phone and `~/phoenix-core`.

## 1. Prepare Termux on the A17

Run these commands in Termux:

```bash
pkg update
pkg install openssh
mkdir -p ~/.ssh
chmod 700 ~/.ssh
ssh-keygen -t ed25519 -a 64 -f ~/.ssh/ci_bridge_ed25519 -C github-actions-a17
cat ~/.ssh/ci_bridge_ed25519.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys ~/.ssh/ci_bridge_ed25519
sshd -p 8022 -o PasswordAuthentication=no -o KbdInteractiveAuthentication=no -o PubkeyAuthentication=yes
```

Keep the private key `~/.ssh/ci_bridge_ed25519` on the phone until you copy it directly into the GitHub Actions secret named `PHONE_SSH_PRIVATE_KEY`. Do not paste it into chat, an issue, a commit, or a log.

The phone must be online in the same Tailscale tailnet as the GitHub Actions runner. Use the A17's Tailscale IPv4 address or MagicDNS name for `PHONE_SSH_HOST`. The Termux account name is the output of `whoami`.

## 2. Pin the Termux host key

Termux's SSH server host public key is normally at:

```text
$PREFIX/etc/ssh/ssh_host_ed25519_key.pub
```

On the A17, replace `PHONE_SSH_HOST` below with the phone's Tailscale IPv4 address or MagicDNS name:

```bash
PHONE_SSH_HOST='REPLACE_WITH_A17_TAILSCALE_IP_OR_MAGICDNS'
printf '[%s]:8022 %s\n' "$PHONE_SSH_HOST" "$(awk '{print $1, $2}' "$PREFIX/etc/ssh/ssh_host_ed25519_key.pub")"
ssh-keygen -lf "$PREFIX/etc/ssh/ssh_host_ed25519_key.pub"
```

Store the printed known-hosts line in the GitHub Actions secret `PHONE_SSH_KNOWN_HOSTS`. Preserve the fingerprint for comparison during setup.

## 3. Add repository Actions secrets

In the repository settings, add these Actions secrets. Secret values are entered directly in GitHub; do not send them in chat.

| Secret | Value |
|---|---|
| `TS_AUTHKEY` | A dedicated Tailscale auth key scoped to the required tailnet access |
| `PHONE_SSH_PRIVATE_KEY` | Full contents of `~/.ssh/ci_bridge_ed25519` |
| `PHONE_SSH_KNOWN_HOSTS` | The host-key line generated in step 2 |
| `PHONE_SSH_HOST` | A17 Tailscale IPv4 address or MagicDNS name |
| `PHONE_SSH_USER` | Output of `whoami` in Termux |

Use a short-lived or otherwise appropriately restricted Tailscale auth key. Restrict the phone's SSH access to the dedicated public key.

## 4. Run the bridge

Open **Actions → A17 Termux SSH Bridge → Run workflow** on branch `feat/a17-tailscale-ssh-bridge`.

A successful run proves the runner joined the tailnet, the pinned host key matched, SSH public-key authentication succeeded, and the read-only census ran on the A17. It does not imply that application services are healthy; those require their own endpoint and process checks.

## Security and scope

- No password-based SSH authentication is used by the workflow.
- Host-key checking is strict; the workflow does not use `ssh-keyscan` as a trust substitute.
- The workflow is manual-dispatch only and runs read-only remote commands.
- No phone data is uploaded, no service is restarted, and no files are changed by the census.
- Do not put private keys, Tailscale auth keys, wallet material, or API tokens in repository files or workflow output.
