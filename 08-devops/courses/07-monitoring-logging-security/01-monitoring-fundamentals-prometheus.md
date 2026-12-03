# 1. Monitoring Fundamentals & Prometheus

[Course index](README.md)

**Objective:** Understand metrics collection and build a basic monitoring system.

## Tutorial

Metrics numeric series, logs events, traces distributed request path. Prometheus scrapes targets; counters increase except reset, gauges vary. On disposable Ubuntu install packages.

```bash
sudo apt update
sudo apt install -y prometheus prometheus-node-exporter
sudo systemctl status prometheus prometheus-node-exporter
sudo promtool check config /etc/prometheus/prometheus.yml
```

## Verify and troubleshoot

Ensure scrape_configs includes job_name: node and static_configs targets: ['localhost:9100']; preserve existing jobs. Restart Prometheus. SSH forward 9090 privately, open /targets. Query up, rate(node_cpu_seconds_total{mode="idle"}[5m]), node_memory_MemAvailable_bytes. Stop exporter, wait up=0, restart.

## Practice checklist

- [ ] Understand metrics, logs, and traces at a high level.
- [ ] Install Prometheus in a lab.
- [ ] Configure scrape targets.
- [ ] Install Node Exporter.
- [ ] Collect Linux CPU, memory, disk, and network metrics.
- [ ] Use basic PromQL queries.
- [ ] Troubleshoot a target that is down.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
