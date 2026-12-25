#!/usr/bin/env bash
# Runs this product's checks: lint, build and the page tests. "next build" also checks the types. The page tests
# (tests/) read the HTML that the build wrote; their result is written as JUnit XML into test-results/, which
# scripts/ci/check-test-count.sh counts.
#
#   scripts/ci/test.sh
#
# The commands run in a Node image referenced by tag and digest (the same one scripts/ci/audit-dependencies.sh
# uses). Only what package-lock.json names is installed. The build downloads web fonts (next/font).
#
# Needs bash and Docker.
# Exit status: 0 every check passed; non-zero otherwise.
set -euo pipefail

NODE_IMAGE="node:24-alpine@sha256:da569d43a16b0fb87cfd57abdbf55e8bf7175a19683ebca4328bbddb68061a4c"
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)

docker run --rm --user "$(id -u):$(id -g)" --env HOME=/tmp --env NEXT_TELEMETRY_DISABLED=1 \
    --volume "$ROOT:/src" --workdir /src "$NODE_IMAGE" \
    sh -euc 'npm ci; npm run lint; npm run build; mkdir -p test-results
        node --test \
            --test-reporter=spec --test-reporter-destination=stdout \
            --test-reporter=junit --test-reporter-destination=test-results/node.xml \
            "tests/**/*.test.mjs"'
