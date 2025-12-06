# devops-toolbox

A collection of tools I experimented with. Most of it revolves around the small `hello-world` node app.

| folder | what |
| --- | --- |
| `hello-world/` | the express app everything else builds, deploys or monitors |
| `docker/` | Dockerfile + playing around with volumes |
| `jenkins/` | pipeline deploying to Elastic Beanstalk |
| `terraform/`, `terraform-single/` | EC2 instances on AWS |
| `pulumi/` | same thing with pulumi |
| `make/`, `just/`, `taskfile/` | the same build/test/run flow in three task runners |
| `Taskfile.yml` | repo-wide `task lint` / `task test` |
| `prometheus/` | prometheus, alertmanager, node-exporter, grafana |
| `nagios/` | http checks + a custom plugin |
| `elk/` | elasticsearch, logstash, kibana, filebeat |
| `kubernetes/hello-world/` | manifests with kustomize overlays |
| `kubernetes/mywebapp-operator/` | kubebuilder operator, with licensei checks |
| `tilt/`, `garden/` | local k8s dev loops |
| `gitops/argocd/`, `gitops/flux/` | gitops |
| `.github/` | actions workflows, dependabot |
| `renovate.json` | renovate |
| `flake.nix` | nix dev shell with all the CLIs (`nix develop` or direnv) |
