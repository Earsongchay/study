# Docker

Containers package an app with its runtime so it runs the same on a laptop, CI, and production. This topic is a hand-drawn 20-page notebook course, from fundamentals to Compose and Swarm.

## Status

- What I understand: the diagrams below cover the material.
- Next: write notes in my own words and add a small Compose lab.

## Diagrams

| Page | Topic |
|---|---|
| [00](diagrams/00-course-outline.png) | Course outline (planned 20-page map; pages 11–20 differ from the actual sheets) |
| [01](diagrams/01-docker-fundamentals.png) | Docker fundamentals |
| [02](diagrams/02-docker-architecture.png) | Docker architecture |
| [03](diagrams/03-images-vs-containers.png) | Images vs containers |
| [04](diagrams/04-dockerfile-basics.png) | Dockerfile basics |
| [05](diagrams/05-building-and-running-containers.png) | Building and running containers |
| [06](diagrams/06-ports-and-networking.png) | Ports and networking |
| [07](diagrams/07-volumes-and-data-persistence.png) | Volumes and data persistence |
| [08](diagrams/08-docker-compose-basics.png) | Docker Compose basics |
| [09](diagrams/09-docker-network-deep-dive.png) | Docker network deep dive |
| [10](diagrams/10-running-containers-docker-run.png) | Running containers (`docker run`) |
| [11](diagrams/11-container-lifecycle-and-management.png) | Container lifecycle and management |
| [12](diagrams/12-volumes-vs-bind-mounts.png) | Volumes vs bind mounts |
| [13](diagrams/13-volumes-vs-bind-mounts-deep-dive.png) | Volumes vs bind mounts (deep dive) |
| [14](diagrams/14-backup-restore-migrate-data.png) | Backup, restore, and migrate data |
| [15](diagrams/15-networking-in-docker.png) | Networking in Docker |
| [16](diagrams/16-docker-compose-multi-container.png) | Compose: multi-container applications |
| [17](diagrams/17-docker-swarm-orchestration-basics.png) | Docker Swarm: orchestration basics |
| [18](diagrams/18-docker-networking-deep-dive.png) | Networking deep dive |
| [19](diagrams/19-docker-volumes-deep-dive.png) | Volumes deep dive |
| [20](diagrams/20-docker-networking-deep-dive-advanced.png) | Networking deep dive (advanced) |

Networking (06, 09, 15, 18, 20) and storage (07, 12, 13, 14, 19) repeat across pages — review them as two groups.

## Related

- [Kubernetes](../kubernetes/README.md) — orchestration beyond Swarm
- [CI/CD](../ci-cd/README.md)
- [Backup](../backup/README.md)
