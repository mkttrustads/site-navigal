#!/usr/bin/env bash
set -euo pipefail

image="${1:?Informe a imagem a testar}"
container="$(docker run -d --network none "$image")"
trap 'docker rm -f "$container" >/dev/null || true' EXIT

for ((attempt=0; attempt<30; attempt++)); do
  health="$(docker inspect --format '{{.State.Health.Status}}' "$container")"
  if [[ "$health" == healthy ]]; then
    # Um tipo inválido exercita a rota Node sem disparar um e-mail.
    docker exec "$container" node -e '
      const options = {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: "smoke-test" }),
        signal: AbortSignal.timeout(5000),
      };
      fetch("http://127.0.0.1:3000/api/contact", options).then(async (response) => {
        const data = await response.json();
        if (response.status !== 400 || data.ok !== false) process.exitCode = 1;
      }).catch((error) => {
        console.error(error);
        process.exitCode = 1;
      });'
    exit 0
  fi
  if [[ "$health" == unhealthy ]] || [[ "$(docker inspect --format '{{.State.Running}}' "$container")" != true ]]; then
    break
  fi
  sleep 2
done

docker logs "$container" >&2
echo "O contêiner de teste não ficou saudável." >&2
exit 1
