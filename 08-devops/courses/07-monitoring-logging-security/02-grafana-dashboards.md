# 2. Grafana Dashboards

[Course index](README.md)

**Objective:** Turn collected metrics into useful operational dashboards.

## Tutorial

Grafana visualizes data sources. Install from official package repo, enable grafana-server, SSH tunnel port 3000, change initial password. Add Prometheus URL http://localhost:9090 if same host, Save & test. Create panels.

```promql
100 * (1 - avg by(instance)(rate(node_cpu_seconds_total{mode="idle"}[5m])))
100 * (1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)
100 * (1 - node_filesystem_avail_bytes{mountpoint="/"} / node_filesystem_size_bytes{mountpoint="/"})
rate(node_network_receive_bytes_total[5m])
```

## Verify and troubleshoot

Set first three units percent, network bytes/sec; legends instance/device. Export sanitized JSON. No data: query directly in Prometheus, inspect time range, labels and URL.

## Practice checklist

- [ ] Install Grafana.
- [ ] Connect Prometheus as a data source.
- [ ] Create CPU and memory panels.
- [ ] Create disk and network panels.
- [ ] Add useful labels and dashboard descriptions.
- [ ] Build a dashboard that helps identify a resource bottleneck.

## Self-assessment

- Explain the concept and why it is used.
- Reproduce the example and compare the expected result above.
- Diagnose the failure described above and record the fix.
- Clean up dedicated resources; never expose credentials.
