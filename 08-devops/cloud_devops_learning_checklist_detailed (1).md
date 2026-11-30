# Cloud / DevOps Engineering — Learning Checklist

**Roadmap:** December 2026 – July 2027  
**Study method:** YouTube videos + AI tutor + hands-on labs  
**Approach:** Each monthly main goal is broken into smaller learning objectives. Every objective has its own practice exercises so you can learn, apply, and verify each skill step by step.

## Progress Overview

| Month | Focus | Status |
| --- | --- | --- |
| [December 2026](#december-2026--linux-administration--networking) | Linux Administration & Networking | ⬜ Not started |
| [January 2027](#january-2027--gitlab-cicd--self-hosted-runners) | GitLab CI/CD & Self-Hosted Runners | ⬜ Not started |
| [February 2027](#february-2027--ansible) | Ansible | ⬜ Not started |
| [March 2027](#march-2027--aws-cloud-engineering) | AWS Cloud Engineering | ⬜ Not started |
| [April 2027](#april-2027--terraform--infrastructure-as-code) | Terraform & Infrastructure as Code | ⬜ Not started |
| [May 2027](#may-2027--kubernetes--helm) | Kubernetes & Helm | ⬜ Not started |
| [June 2027](#june-2027--monitoring-logging--security) | Monitoring, Logging & Security | ⬜ Not started |
| [July 2027](#july-2027--portfolio--job-preparation) | Portfolio & Job Preparation | ⬜ Not started |

> Status key: ⬜ Not started · 🟨 In progress · ✅ Done

---

## December 2026 — Linux Administration & Networking

**Main goal:** Become confident administering, securing, and troubleshooting Linux servers.

**📺 Recommended YouTube channels:**

- **Learn Linux TV** — Linux crash course series, server admin, SSH and UFW.
- **NetworkChuck** — Beginner-friendly Linux and networking explanations.
- **Practical Networking** — Subnetting, IP addressing and how networks work.
- **freeCodeCamp.org** — Long full courses when you want one structured video.

### 1. Linux Fundamentals

**Objective:** Understand the Linux environment and navigate the command line.

**Practice exercises:**

- [ ] Install Ubuntu Server on a virtual machine or VPS.
- [ ] Navigate directories using `cd`, `ls`, and `pwd`.
- [ ] Create, copy, move, and delete files using `touch`, `cp`, `mv`, and `rm`.
- [ ] Search for files and text using `find` and `grep`.
- [ ] Learn how to read command manuals using `man` and `--help`.
- [ ] Practice editing files with `nano` or `vim`.

**📺 YouTube search:** `linux command line for beginners` · `vim basics tutorial`

**🤖 AI prompts:**

- *"Explain the Linux filesystem layout (/etc, /var, /home, /usr) with real examples, then give me 5 navigation tasks."*
- *"Quiz me on find and grep: give me tasks, and check my commands before showing answers."*

### 2. Users, Groups & Permissions

**Objective:** Manage server accounts and control access to files and directories.

**Practice exercises:**

- [ ] Create, modify, and delete Linux users.
- [ ] Create groups and add users to groups.
- [ ] Inspect file ownership and permissions.
- [ ] Change permissions using `chmod`.
- [ ] Change ownership using `chown`.
- [ ] Configure and test `sudo` access.
- [ ] Create a shared directory with group-based permissions.

**📺 YouTube search:** `linux users and groups tutorial` · `chmod chown explained`

**🤖 AI prompts:**

- *"Explain rwx and numeric permissions (755, 644) with a real server example, then test me."*
- *"Give me a scenario where two teams need a shared folder, and let me design the permissions. Hints only."*

### 3. Processes, Services & Logs

**Objective:** Manage running processes and troubleshoot Linux services.

**Practice exercises:**

- [ ] Inspect processes using `ps`, `top`, and `htop`.
- [ ] Find and stop a process safely.
- [ ] Manage services using `systemctl`.
- [ ] Enable a service to start at boot.
- [ ] Inspect system logs using `journalctl`.
- [ ] Check disk and memory usage using `df`, `du`, and `free`.
- [ ] Stop a lab service, investigate why it failed, and restore it.

**📺 YouTube search:** `systemctl journalctl tutorial` · `linux process management ps top`

**🤖 AI prompts:**

- *"Explain what systemd does at boot and how systemctl and journalctl fit together."*
- *"Create a broken-service scenario for me to diagnose with journalctl. Describe symptoms only."*

### 4. SSH & Server Security

**Objective:** Secure remote server access and apply basic host security.

**Practice exercises:**

- [ ] Generate an SSH key pair.
- [ ] Configure SSH key-based authentication.
- [ ] Connect to a VPS using SSH.
- [ ] Review SSH server settings and apply basic hardening in a lab.
- [ ] Configure UFW firewall rules.
- [ ] Inspect listening ports using `ss`.
- [ ] Test access after changing firewall rules; keep a recovery route so you do not lock yourself out.
- [ ] Review user access and remove accounts or keys that are no longer needed.

**📺 YouTube search:** `ssh key authentication setup ubuntu` · `ufw firewall tutorial`

**🤖 AI prompts:**

- *"Review my sshd_config and tell me which hardening settings matter most and why."*
- *"Walk me through a safe order for changing SSH and firewall settings so I don't lock myself out."*

### 5. Networking & DNS

**Objective:** Understand how servers communicate and learn to diagnose network problems.

**Practice exercises:**

- [ ] Explain IP addresses, subnet masks, gateways, ports, and routing.
- [ ] Inspect network interfaces and routes.
- [ ] Test connectivity using `ping` and `traceroute`.
- [ ] Inspect DNS records for a domain.
- [ ] Troubleshoot DNS resolution using `dig` or `nslookup`.
- [ ] Test HTTP requests using `curl`.
- [ ] Use `ss` to identify which process is listening on a port.
- [ ] Diagnose a simulated DNS or connectivity failure.

**📺 YouTube search:** `subnetting explained` · `dns explained dig`

**🤖 AI prompts:**

- *"Give me 5 subnetting problems of increasing difficulty and check my answers."*
- *"Simulate a 'website not loading' problem. Ask me what command I'd run at each step."*

### 6. Nginx, Domains & HTTPS

**Objective:** Host a website securely using Nginx and a domain name.

**Practice exercises:**

- [ ] Install and start Nginx.
- [ ] Configure an Nginx server block.
- [ ] Point a domain to the server using DNS records.
- [ ] Configure HTTPS with a trusted TLS certificate.
- [ ] Inspect Nginx access and error logs.
- [ ] Troubleshoot common HTTP errors such as 403, 404, and 502.
- [ ] Explain the request path from DNS lookup to the web server.

**📺 YouTube search:** `nginx server block tutorial` · `certbot nginx https`

**🤖 AI prompts:**

- *"Explain step by step what happens from typing a domain in a browser to Nginx returning a page."*
- *"Give me a 502 Bad Gateway scenario and help me troubleshoot it with hints only."*

**Monthly deliverable:**

- [ ] A secured Linux VPS hosting a domain through Nginx and HTTPS, with setup notes and a troubleshooting guide.

---

## January 2027 — GitLab CI/CD & Self-Hosted Runners

**Main goal:** Build and troubleshoot CI/CD pipelines and independently configure a self-hosted GitLab Runner.

**📺 Recommended YouTube channels:**

- **TechWorld with Nana** — Clear CI/CD and GitLab pipeline walkthroughs.
- **GitLab (official)** — Features, runners and current best practices.
- **Christian Lempa** — Self-hosted tooling and homelab setups.

### 1. CI/CD Fundamentals

**Objective:** Understand how code moves from a repository through testing, building, and deployment.

**Practice exercises:**

- [ ] Explain continuous integration and continuous delivery/deployment.
- [ ] Identify pipelines, stages, jobs, scripts, and artifacts in `.gitlab-ci.yml`.
- [ ] Create a basic pipeline that runs when code is pushed.
- [ ] Add separate test, build, and deploy stages.
- [ ] Use job dependencies and execution rules.
- [ ] Read pipeline logs and identify why a job failed.

**📺 YouTube search:** `gitlab ci cd tutorial for beginners` · `gitlab ci rules needs`

**🤖 AI prompts:**

- *"Explain each line of my .gitlab-ci.yml and what would break if I removed it."*
- *"Give me a failing pipeline log and ask me to find the cause."*

### 2. GitLab Runner Architecture

**Objective:** Understand how GitLab Runner receives and executes CI/CD jobs.

**Practice exercises:**

- [ ] Explain the relationship between GitLab, runners, jobs, and executors.
- [ ] Compare shared, group, and project runners.
- [ ] Understand Shell and Docker executors.
- [ ] Identify when runner tags are required.
- [ ] Inspect runner status and job assignment.

**📺 YouTube search:** `gitlab runner explained` · `gitlab runner executors`

**🤖 AI prompts:**

- *"Explain how a job travels from GitLab to a runner and back, using a simple diagram in text."*
- *"Compare Shell and Docker executors: when would I choose each, and what are the security risks?"*

### 3. Install & Register a Self-Hosted Runner

**Objective:** Set up your own runner on a Linux server and connect it to GitLab.

**Practice exercises:**

- [ ] Prepare a Linux VM or VPS for the runner.
- [ ] Install GitLab Runner.
- [ ] Register the runner using the current GitLab registration workflow.
- [ ] Connect the runner to a test project.
- [ ] Run a simple pipeline job on the self-hosted runner.
- [ ] Verify runner status and inspect service logs.
- [ ] Unregister and re-register a test runner to understand its lifecycle.

**📺 YouTube search:** `gitlab runner install register` · `gitlab runner authentication token`

**🤖 AI prompts:**

- *"Walk me through the current GitLab Runner registration workflow and how it differs from older tutorials."*
- *"My runner shows offline. Give me a step-by-step checklist to diagnose it."*

### 4. Runner Configuration & Executors

**Objective:** Configure how jobs run and control which jobs a runner accepts.

**Practice exercises:**

- [ ] Inspect and explain the important sections of `config.toml`.
- [ ] Configure and test the Shell executor.
- [ ] Configure and test the Docker executor.
- [ ] Configure runner tags and match them in `.gitlab-ci.yml`.
- [ ] Review concurrent job settings.
- [ ] Test what happens when a job requests a tag no runner has.
- [ ] Troubleshoot a runner that is offline or unable to pick up jobs.

**📺 YouTube search:** `gitlab runner config.toml` · `gitlab runner docker executor`

**🤖 AI prompts:**

- *"Review my config.toml and explain each section, including security risks."*
- *"My jobs stay pending even though the runner is online. Help me diagnose it with hints only."*

### 5. Pipeline Artifacts, Cache & Variables

**Objective:** Pass build outputs between jobs and manage pipeline data safely.

**Practice exercises:**

- [ ] Save and download job artifacts.
- [ ] Configure cache for dependencies.
- [ ] Compare artifacts and cache.
- [ ] Define CI/CD variables.
- [ ] Use masked and protected variables where appropriate.
- [ ] Avoid printing secrets in job logs.
- [ ] Test pipeline behavior across branches and tags.

**📺 YouTube search:** `gitlab ci artifacts vs cache` · `gitlab ci variables masked protected`

**🤖 AI prompts:**

- *"Explain the difference between artifacts and cache with a real Node or Python example."*
- *"Review my pipeline for any place where a secret could leak into logs."*

### 6. Docker Build & Automated Deployment

**Objective:** Build an application image and deploy it to a VPS through GitLab CI/CD.

**Practice exercises:**

- [ ] Create a Dockerfile for a sample application.
- [ ] Build the Docker image in a GitLab pipeline.
- [ ] Tag the image consistently.
- [ ] Push the image to a container registry.
- [ ] Configure a deployment job that connects to a VPS over SSH.
- [ ] Deploy the new image and verify the application.
- [ ] Add a basic rollback or recovery procedure.
- [ ] Review runner isolation, permissions, and security risks.

**📺 YouTube search:** `gitlab ci docker build push registry` · `gitlab ci deploy to vps ssh`

**🤖 AI prompts:**

- *"Review my Dockerfile for size, security, and caching improvements."*
- *"Help me design a simple rollback procedure for my VPS deployment. Let me propose one first."*

**Monthly deliverable:**

- [ ] A self-hosted GitLab Runner and a working pipeline that builds, stores, and deploys an application to a VPS.

---

## February 2027 — Ansible

**Main goal:** Automate Linux server configuration and application deployment with repeatable, maintainable playbooks.

**📺 Recommended YouTube channels:**

- **Jeff Geerling** — Ansible 101 series — the classic hands-on Ansible course.
- **Learn Linux TV** — Ansible beginner series with practical server tasks.
- **TechWorld with Nana** — Ansible concepts and overview.

### 1. Ansible Fundamentals

**Objective:** Understand Ansible architecture and how it manages remote machines.

**Practice exercises:**

- [ ] Install Ansible on a control machine.
- [ ] Explain control nodes, managed nodes, modules, and playbooks.
- [ ] Configure SSH access to a test Linux server.
- [ ] Create an inventory file.
- [ ] Run `ansible all -m ping` against the test inventory.
- [ ] Run basic ad-hoc commands against managed hosts.

**📺 YouTube search:** `ansible 101` · `ansible inventory ad hoc commands`

**🤖 AI prompts:**

- *"Explain control node, managed node, inventory, module and playbook using one simple example."*
- *"Give me 5 ad-hoc command tasks to practice and check my commands."*

### 2. Playbooks, Tasks & Modules

**Objective:** Write playbooks that automate common server administration tasks.

**Practice exercises:**

- [ ] Create a playbook with multiple tasks.
- [ ] Install and update packages.
- [ ] Create users, groups, directories, and files.
- [ ] Manage services with Ansible modules.
- [ ] Use `become` for privilege escalation.
- [ ] Run playbooks with check mode where supported.
- [ ] Troubleshoot syntax and task failures.

**📺 YouTube search:** `ansible playbook tutorial` · `ansible become check mode`

**🤖 AI prompts:**

- *"Turn these manual setup steps into a playbook, but let me write it first and review mine."*
- *"Here is my failed playbook output. Help me understand the error with hints only."*

### 3. Variables, Templates & Handlers

**Objective:** Make playbooks reusable and configure services from templates.

**Practice exercises:**

- [ ] Define playbook and inventory variables.
- [ ] Use variable precedence in a small example.
- [ ] Create a Jinja2 template.
- [ ] Generate an Nginx configuration from a template.
- [ ] Use handlers to restart a service only when configuration changes.
- [ ] Separate environment-specific values from task logic.

**📺 YouTube search:** `ansible jinja2 templates` · `ansible handlers variables`

**🤖 AI prompts:**

- *"Explain Ansible variable precedence with a small example I can test myself."*
- *"Review my Nginx Jinja2 template and handler setup."*

### 4. Roles & Reusable Automation

**Objective:** Organize automation into reusable components.

**Practice exercises:**

- [ ] Create an Ansible role.
- [ ] Organize tasks, handlers, templates, files, and defaults.
- [ ] Create separate roles for common server components.
- [ ] Apply multiple roles from one playbook.
- [ ] Reuse roles across two test servers.

**📺 YouTube search:** `ansible roles explained` · `ansible galaxy role structure`

**🤖 AI prompts:**

- *"Give me a role structure for Nginx + Docker + UFW and explain each folder."*
- *"Review how I split my playbook into roles. What would you change?"*

### 5. Secrets, Idempotency & Reliability

**Objective:** Protect sensitive values and make automation safe to run repeatedly.

**Practice exercises:**

- [ ] Encrypt sensitive variables using Ansible Vault.
- [ ] Run a playbook more than once and verify that it does not make unnecessary changes.
- [ ] Understand idempotency and identify non-idempotent tasks.
- [ ] Add basic validation and failure handling.
- [ ] Troubleshoot SSH, privilege escalation, and module errors.
- [ ] Keep secrets and private keys out of source control.

**📺 YouTube search:** `ansible vault tutorial` · `ansible idempotency`

**🤖 AI prompts:**

- *"Is this task idempotent? Explain why or why not, and how to fix it."*
- *"Explain how to use Ansible Vault in a team without sharing the password insecurely."*

### 6. Ansible with GitLab CI/CD

**Objective:** Run configuration management and deployment from an automated pipeline.

**Practice exercises:**

- [ ] Store an Ansible project in GitLab.
- [ ] Prepare CI/CD variables for a safe test environment.
- [ ] Run syntax checks in a pipeline.
- [ ] Trigger a playbook from a deployment job.
- [ ] Deploy a Dockerized application using Ansible.
- [ ] Review logs and protect deployment credentials.

**📺 YouTube search:** `ansible gitlab ci pipeline` · `ansible lint ci`

**🤖 AI prompts:**

- *"Help me design a GitLab pipeline that lints, checks and runs my playbook safely. Hints first."*
- *"Review how I store SSH keys and Vault passwords in CI/CD variables."*

**Monthly deliverable:**

- [ ] An Ansible repository that configures a VPS, installs Docker and Nginx, applies firewall settings, and deploys a Docker Compose application.

---

## March 2027 — AWS Cloud Engineering

**Main goal:** Understand core AWS services and deploy an application using secure, cost-conscious cloud infrastructure.

**📺 Recommended YouTube channels:**

- **freeCodeCamp.org** — Full AWS Cloud Practitioner / Solutions Architect courses (Andrew Brown).
- **Be A Better Dev** — Short, practical AWS service explanations.
- **AWS (official) / AWS Events** — Service deep dives and architecture talks.

### 1. AWS Account, IAM & Security

**Objective:** Understand AWS access management and establish safe account practices.

**Practice exercises:**

- [ ] Set up an AWS account.
- [ ] Enable multi-factor authentication for the root account.
- [ ] Configure a billing budget and billing alerts.
- [ ] Learn IAM users, groups, roles, and policies.
- [ ] Apply least-privilege permissions in a lab.
- [ ] Understand access keys and why they must be protected.
- [ ] Review the AWS shared responsibility model.

**📺 YouTube search:** `aws iam tutorial for beginners` · `aws billing budget alerts`

**🤖 AI prompts:**

- *"Review this IAM policy and tell me if it follows least privilege."*
- *"Explain the difference between IAM users, roles and policies with a real scenario."*

### 2. EC2 & Linux on AWS

**Objective:** Launch, access, and manage virtual servers in AWS.

**Practice exercises:**

- [ ] Launch an EC2 instance using a suitable low-cost option.
- [ ] Select and understand an Amazon Machine Image.
- [ ] Connect to the instance securely.
- [ ] Configure security group rules.
- [ ] Install and run a web server on EC2.
- [ ] Review instance status checks and system logs.
- [ ] Stop or terminate lab resources when finished.

**📺 YouTube search:** `aws ec2 tutorial` · `aws security groups explained`

**🤖 AI prompts:**

- *"Before I start this EC2 lab, list every resource that can cost money and how to delete it."*
- *"I can't SSH into my EC2 instance. Give me a troubleshooting checklist."*

### 3. VPC & Networking

**Objective:** Understand how AWS networks isolate and connect cloud resources.

**Practice exercises:**

- [ ] Understand VPCs and CIDR ranges.
- [ ] Create a VPC.
- [ ] Create public and private subnets.
- [ ] Configure route tables.
- [ ] Understand Internet Gateways and NAT Gateways.
- [ ] Configure security groups and network ACLs.
- [ ] Trace how traffic reaches an EC2 instance.
- [ ] Troubleshoot a deliberately incorrect route or security rule.

**📺 YouTube search:** `aws vpc explained public private subnet` · `aws nat gateway internet gateway`

**🤖 AI prompts:**

- *"Describe in text the network path from the internet to an EC2 instance in a private subnet."*
- *"Give me a broken VPC scenario (wrong route or rule) and let me find the problem."*

### 4. Storage & Databases

**Objective:** Understand common AWS storage and managed database services.

**Practice exercises:**

- [ ] Create an S3 bucket.
- [ ] Upload and retrieve objects.
- [ ] Review bucket policies and public access settings.
- [ ] Understand storage classes and lifecycle rules.
- [ ] Learn the purpose of Amazon RDS.
- [ ] Understand database subnet groups and security group access.
- [ ] Avoid leaving paid database resources running after a lab.

**📺 YouTube search:** `aws s3 bucket policy` · `aws rds tutorial`

**🤖 AI prompts:**

- *"Review my S3 bucket policy and tell me if anything is publicly exposed."*
- *"Explain how an EC2 app connects to RDS securely, including subnets and security groups."*

### 5. Load Balancing, DNS & Monitoring

**Objective:** Understand how applications receive traffic and how AWS resources are monitored.

**Practice exercises:**

- [ ] Understand Application Load Balancers.
- [ ] Create a basic load balancer lab if budget permits.
- [ ] Configure target groups and health checks.
- [ ] Learn the purpose of Route 53.
- [ ] Understand DNS records and routing policies.
- [ ] Explore CloudWatch metrics, logs, and alarms.
- [ ] Troubleshoot an unhealthy target in a test environment.

**📺 YouTube search:** `aws application load balancer tutorial` · `aws cloudwatch alarms`

**🤖 AI prompts:**

- *"Explain how an ALB, target groups and health checks work together."*
- *"My target is unhealthy. Walk me through how to diagnose it with hints only."*

### 6. Deploy an Application on AWS

**Objective:** Combine AWS compute, networking, access control, and monitoring in one deployment.

**Practice exercises:**

- [ ] Design a simple architecture for a sample application.
- [ ] Deploy the application to EC2.
- [ ] Configure network access using security groups.
- [ ] Connect a domain if available.
- [ ] Enable HTTPS using an appropriate architecture.
- [ ] Configure basic CloudWatch monitoring.
- [ ] Document the architecture and security choices.
- [ ] Delete or stop resources that are no longer needed.

**📺 YouTube search:** `deploy web app on aws ec2` · `aws architecture diagram beginner`

**🤖 AI prompts:**

- *"Review my AWS architecture for security, cost and single points of failure."*
- *"Help me write a cleanup checklist so nothing keeps charging me after the lab."*

**Monthly deliverable:**

- [ ] An application deployed on AWS with documented architecture, networking, access controls, and monitoring.

---

## April 2027 — Terraform & Infrastructure as Code

**Main goal:** Use Terraform to define, provision, update, and manage cloud infrastructure as code.

**📺 Recommended YouTube channels:**

- **TechWorld with Nana** — Terraform explained and hands-on with AWS.
- **freeCodeCamp.org** — Complete Terraform course (DevOps Directive).
- **HashiCorp (official)** — Terraform features and workflows.

### 1. Terraform Fundamentals

**Objective:** Understand Terraform's workflow and configuration language.

**Practice exercises:**

- [ ] Install Terraform.
- [ ] Configure the AWS provider.
- [ ] Understand providers, resources, and data sources.
- [ ] Create a basic Terraform configuration.
- [ ] Use `terraform init`, `fmt`, `validate`, and `plan`.
- [ ] Apply a small lab configuration.
- [ ] Destroy lab resources when finished.

**📺 YouTube search:** `terraform tutorial for beginners aws` · `terraform init plan apply`

**🤖 AI prompts:**

- *"Explain this terraform plan output line by line."*
- *"Give me a small Terraform task and review my configuration when I'm done."*

### 2. Variables, Outputs & Dependencies

**Objective:** Make infrastructure configurations reusable and understandable.

**Practice exercises:**

- [ ] Define input variables.
- [ ] Use variable types and validation.
- [ ] Define outputs.
- [ ] Use local values.
- [ ] Reference data sources.
- [ ] Understand implicit and explicit dependencies.
- [ ] Separate configuration values from reusable resource definitions.

**📺 YouTube search:** `terraform variables outputs locals` · `terraform depends_on`

**🤖 AI prompts:**

- *"Explain implicit vs explicit dependencies with an example I can run."*
- *"Review my variables for good types, defaults and validation."*

### 3. State Management

**Objective:** Understand how Terraform tracks infrastructure and how to protect state.

**Practice exercises:**

- [ ] Inspect a Terraform state file in a local lab.
- [ ] Understand the relationship between configuration and state.
- [ ] Learn why state files can contain sensitive information.
- [ ] Configure remote state storage.
- [ ] Understand state locking and concurrent operations.
- [ ] Never commit state files or secrets to a public repository.
- [ ] Practice safe state backup and recovery concepts.

**📺 YouTube search:** `terraform state explained` · `terraform remote state s3 locking`

**🤖 AI prompts:**

- *"What could go wrong if two people run terraform apply at the same time?"*
- *"Explain why state files contain secrets and how to protect them."*

### 4. Modules & Reusability

**Objective:** Build reusable infrastructure components.

**Practice exercises:**

- [ ] Create a Terraform module.
- [ ] Pass input variables into a module.
- [ ] Return outputs from a module.
- [ ] Create modules for networking and compute.
- [ ] Call modules from a root configuration.
- [ ] Organize a project into clear files and directories.

**📺 YouTube search:** `terraform modules tutorial` · `terraform project structure`

**🤖 AI prompts:**

- *"Help me split this Terraform config into network and compute modules. Hints first."*
- *"Review my module inputs and outputs. Are they clear and reusable?"*

### 5. Lifecycle, Import & Environment Management

**Objective:** Manage changes to existing infrastructure safely.

**Practice exercises:**

- [ ] Understand resource lifecycle settings.
- [ ] Review a Terraform plan before applying changes.
- [ ] Learn how to import existing infrastructure.
- [ ] Understand workspaces and their appropriate use cases.
- [ ] Practice changing a resource and reviewing the proposed plan.
- [ ] Identify destructive changes before applying them.

**📺 YouTube search:** `terraform import` · `terraform lifecycle prevent_destroy`

**🤖 AI prompts:**

- *"Show me a plan that would destroy a resource and ask me to spot it."*
- *"Explain when to use workspaces vs separate directories for environments."*

### 6. Terraform with AWS & GitLab CI/CD

**Objective:** Provision AWS infrastructure through a controlled workflow.

**Practice exercises:**

- [ ] Provision a VPC and subnets with Terraform.
- [ ] Provision security groups and EC2 resources.
- [ ] Add variables and outputs for the infrastructure.
- [ ] Create reusable modules.
- [ ] Add Terraform formatting and validation to GitLab CI/CD.
- [ ] Add a plan stage for review.
- [ ] Protect credentials and state.
- [ ] Use approval controls before applying infrastructure changes.

**📺 YouTube search:** `terraform gitlab ci pipeline` · `terraform plan approval pipeline`

**🤖 AI prompts:**

- *"Help me design a GitLab pipeline with fmt, validate, plan and a manual apply."*
- *"Review how my pipeline handles AWS credentials and state."*

**Monthly deliverable:**

- [ ] A reusable Terraform project that provisions documented AWS infrastructure through a controlled GitLab pipeline.

---

## May 2027 — Kubernetes & Helm

**Main goal:** Understand container orchestration and deploy and manage applications on Kubernetes.

**📺 Recommended YouTube channels:**

- **TechWorld with Nana** — Kubernetes crash course and Helm tutorials.
- **KodeKloud** — Kubernetes for beginners with hands-on labs.
- **freeCodeCamp.org** — Full Kubernetes courses.

### 1. Kubernetes Architecture & Setup

**Objective:** Understand the Kubernetes cluster and its main components.

**Practice exercises:**

- [ ] Install Minikube or another local Kubernetes environment.
- [ ] Learn the role of the control plane and worker nodes.
- [ ] Understand the API server, scheduler, controller manager, and etcd.
- [ ] Learn how `kubectl` communicates with a cluster.
- [ ] Inspect cluster nodes and namespaces.
- [ ] Review Kubernetes resource YAML structure.

**📺 YouTube search:** `kubernetes crash course` · `minikube tutorial`

**🤖 AI prompts:**

- *"Explain the Kubernetes control plane components with a simple analogy, then quiz me."*
- *"Give me 5 kubectl exploration tasks and check my commands."*

### 2. Pods, Deployments & ReplicaSets

**Objective:** Deploy containers and maintain the desired number of application instances.

**Practice exercises:**

- [ ] Create and inspect a Pod.
- [ ] View Pod logs and events.
- [ ] Create a Deployment.
- [ ] Scale a Deployment up and down.
- [ ] Understand ReplicaSets.
- [ ] Update an application image.
- [ ] Roll back a Deployment.
- [ ] Troubleshoot a Pod that cannot start.

**📺 YouTube search:** `kubernetes deployment tutorial` · `kubernetes rollout rollback`

**🤖 AI prompts:**

- *"Explain Deployment → ReplicaSet → Pod, then quiz me."*
- *"My pod is in CrashLoopBackOff. Give me a step-by-step debugging checklist using kubectl."*

### 3. Services & Application Networking

**Objective:** Expose workloads and understand how services communicate.

**Practice exercises:**

- [ ] Create a ClusterIP Service.
- [ ] Test communication between Pods.
- [ ] Create NodePort or LoadBalancer examples where supported.
- [ ] Understand service selectors and endpoints.
- [ ] Configure Ingress using a suitable controller.
- [ ] Route traffic to an application.
- [ ] Troubleshoot a Service with no healthy endpoints.

**📺 YouTube search:** `kubernetes services explained` · `kubernetes ingress tutorial`

**🤖 AI prompts:**

- *"Explain ClusterIP, NodePort, LoadBalancer and Ingress, and when to use each."*
- *"My Service has no endpoints. Help me find out why with hints only."*

### 4. Configuration & Persistent Storage

**Objective:** Manage application configuration, sensitive values, and persistent data.

**Practice exercises:**

- [ ] Create and mount a ConfigMap.
- [ ] Create and use a Kubernetes Secret.
- [ ] Understand why base64 encoding is not encryption.
- [ ] Create a PersistentVolumeClaim.
- [ ] Understand PersistentVolumes and storage classes.
- [ ] Mount persistent storage into a workload.
- [ ] Verify that application data survives Pod replacement.

**📺 YouTube search:** `kubernetes configmap secret` · `kubernetes persistent volume claim`

**🤖 AI prompts:**

- *"Explain why Kubernetes Secrets are not encrypted by default and what to do about it."*
- *"Review my PVC and Deployment YAML for storage mistakes."*

### 5. Reliability & Resource Management

**Objective:** Configure workloads to recover from failures and use cluster resources responsibly.

**Practice exercises:**

- [ ] Configure resource requests and limits.
- [ ] Add liveness and readiness probes.
- [ ] Learn startup probes.
- [ ] Practice rolling updates and rollbacks.
- [ ] Inspect resource usage.
- [ ] Understand restart policies and Pod lifecycle.
- [ ] Simulate an application failure and observe recovery.

**📺 YouTube search:** `kubernetes probes liveness readiness` · `kubernetes requests limits`

**🤖 AI prompts:**

- *"Explain the difference between liveness, readiness and startup probes with examples."*
- *"What happens when a container exceeds its memory limit? Let me guess first."*

### 6. Helm & Basic RBAC

**Objective:** Package Kubernetes applications and control access to cluster resources.

**Practice exercises:**

- [ ] Install Helm.
- [ ] Create a Helm chart.
- [ ] Configure chart values.
- [ ] Install and upgrade a release.
- [ ] Roll back a Helm release.
- [ ] Understand Roles, ClusterRoles, and bindings.
- [ ] Create a limited-permission service account in a lab.
- [ ] Troubleshoot a failed Helm deployment.

**📺 YouTube search:** `helm chart tutorial` · `kubernetes rbac explained`

**🤖 AI prompts:**

- *"Review my Helm values.yaml and Deployment template for mistakes."*
- *"Help me create a read-only service account for one namespace. Hints first."*

**Monthly deliverable:**

- [ ] A multi-service application deployed to Kubernetes using Helm, with configuration, storage, health checks, and basic access controls.

---

## June 2027 — Monitoring, Logging & Security

**Main goal:** Monitor infrastructure and applications, detect failures, investigate incidents, and apply basic operational security practices.

**📺 Recommended YouTube channels:**

- **TechWorld with Nana** — Prometheus monitoring explained.
- **Grafana Labs (official)** — Grafana dashboards, alerting and Loki.
- **Christian Lempa** — Self-hosted monitoring stacks with Docker.

### 1. Monitoring Fundamentals & Prometheus

**Objective:** Understand metrics collection and build a basic monitoring system.

**Practice exercises:**

- [ ] Understand metrics, logs, and traces at a high level.
- [ ] Install Prometheus in a lab.
- [ ] Configure scrape targets.
- [ ] Install Node Exporter.
- [ ] Collect Linux CPU, memory, disk, and network metrics.
- [ ] Use basic PromQL queries.
- [ ] Troubleshoot a target that is down.

**📺 YouTube search:** `prometheus tutorial for beginners` · `promql basics`

**🤖 AI prompts:**

- *"Write 5 PromQL practice questions for CPU, memory and disk, and check my queries."*
- *"My Prometheus target shows DOWN. Give me a troubleshooting checklist."*

### 2. Grafana Dashboards

**Objective:** Turn collected metrics into useful operational dashboards.

**Practice exercises:**

- [ ] Install Grafana.
- [ ] Connect Prometheus as a data source.
- [ ] Create CPU and memory panels.
- [ ] Create disk and network panels.
- [ ] Add useful labels and dashboard descriptions.
- [ ] Build a dashboard that helps identify a resource bottleneck.

**📺 YouTube search:** `node exporter grafana dashboard` · `grafana dashboard tutorial`

**🤖 AI prompts:**

- *"Review my dashboard layout: what would help an on-call engineer most?"*
- *"Explain which panel types fit CPU, disk, and network data."*

### 3. Alerting

**Objective:** Detect important failures and notify the appropriate person.

**Practice exercises:**

- [ ] Understand alert rules and alert states.
- [ ] Configure an alert for high CPU usage.
- [ ] Configure an alert for low disk space.
- [ ] Configure an alert for a service or target being unavailable.
- [ ] Explore Alertmanager routing and receivers.
- [ ] Trigger a test alert and verify the notification path.
- [ ] Review alert quality and reduce noisy alerts.

**📺 YouTube search:** `alertmanager tutorial` · `grafana alerting tutorial`

**🤖 AI prompts:**

- *"Help me write alert rules for high CPU, low disk and a down target. Let me try first."*
- *"Explain what makes an alert noisy and how to fix it."*

### 4. Logging & Troubleshooting

**Objective:** Use logs and metrics together to investigate application and infrastructure problems.

**Practice exercises:**

- [ ] Review Linux logs with `journalctl`.
- [ ] Inspect Nginx access and error logs.
- [ ] Collect and inspect Docker container logs.
- [ ] Explore centralized logging concepts and a lab implementation.
- [ ] Inspect Kubernetes events and workload logs.
- [ ] Correlate a service failure with relevant metrics and logs.
- [ ] Write a short troubleshooting timeline.

**📺 YouTube search:** `grafana loki logging` · `docker logs kubernetes logs troubleshooting`

**🤖 AI prompts:**

- *"Give me a log excerpt from a failing service and ask me to find the cause."*
- *"Explain how to correlate a metric spike with logs, step by step."*

### 5. Security & Operational Practices

**Objective:** Apply practical security controls to servers and workloads.

**Practice exercises:**

- [ ] Review SSH hardening and account access.
- [ ] Review firewall rules and exposed ports.
- [ ] Apply least-privilege access where practical.
- [ ] Review secret handling in CI/CD and deployment configuration.
- [ ] Check for outdated packages and known vulnerabilities using appropriate tools.
- [ ] Review container image sources and avoid unnecessary privileges.
- [ ] Document backup requirements and recovery steps.

**📺 YouTube search:** `linux server security checklist` · `container image vulnerability scanning trivy`

**🤖 AI prompts:**

- *"Review my server setup against a basic security checklist."*
- *"Explain how to scan container images for vulnerabilities and what to do with the results."*

### 6. Incident Response & Recovery

**Objective:** Follow a structured process to investigate and recover from failures.

**Practice exercises:**

- [ ] Simulate a stopped web service.
- [ ] Simulate high CPU or low disk space in a safe lab.
- [ ] Investigate a failed container or Kubernetes workload.
- [ ] Identify symptoms, impact, and likely root cause.
- [ ] Restore service and verify recovery.
- [ ] Write an incident report with timeline, cause, resolution, and prevention.
- [ ] Test a backup restoration process.

**📺 YouTube search:** `incident postmortem example` · `sre incident response`

**🤖 AI prompts:**

- *"Simulate an incident: describe symptoms only, and I'll investigate."*
- *"Review my incident report and tell me what's missing."*

**Monthly deliverable:**

- [ ] A monitoring and alerting setup with Grafana dashboards, tested alerts, and documented incident and recovery exercises.

---

## July 2027 — Portfolio & Job Preparation

**Main goal:** Combine your skills into complete projects, demonstrate practical ability, and prepare to apply for junior Cloud Engineer and DevOps Engineer roles.

**📺 Recommended YouTube channels:**

- **TechWorld with Nana** — DevOps project ideas and career advice.
- **Abhishek Veeramalla** — DevOps projects and interview question series.
- **freeCodeCamp.org** — Interview prep and career videos.

### 1. Portfolio Project 1 — Automated VPS Deployment

**Objective:** Demonstrate automated application delivery to a Linux VPS.

**Practice exercises:**

- [ ] Create or select a sample application.
- [ ] Containerize it with Docker.
- [ ] Configure a self-hosted GitLab Runner.
- [ ] Build and publish the image through GitLab CI/CD.
- [ ] Use Ansible to configure the VPS.
- [ ] Deploy the application behind Nginx.
- [ ] Configure domain and HTTPS if available.
- [ ] Document the architecture, pipeline, and recovery process.

**📺 YouTube search:** `devops project gitlab ansible docker` · `devops portfolio projects`

**🤖 AI prompts:**

- *"Review my project architecture and suggest what would impress a hiring manager."*
- *"Ask me questions about this project as if you were interviewing me."*

### 2. Portfolio Project 2 — AWS Infrastructure Automation

**Objective:** Demonstrate the ability to provision and explain cloud infrastructure as code.

**Practice exercises:**

- [ ] Design an AWS architecture for a sample application.
- [ ] Use Terraform to create a VPC and subnets.
- [ ] Configure security groups and IAM permissions.
- [ ] Provision compute resources.
- [ ] Add a load balancer if appropriate for the project and budget.
- [ ] Configure monitoring and useful outputs.
- [ ] Add GitLab CI/CD validation and plan steps.
- [ ] Document cost considerations and cleanup instructions.

**📺 YouTube search:** `terraform aws project` · `aws architecture diagram tool`

**🤖 AI prompts:**

- *"Review my Terraform repo structure and README for clarity."*
- *"Ask me to explain my AWS design decisions and challenge weak points."*

### 3. Portfolio Project 3 — Kubernetes Application Platform

**Objective:** Demonstrate application deployment, orchestration, and monitoring.

**Practice exercises:**

- [ ] Prepare a local or suitable cloud Kubernetes cluster.
- [ ] Deploy a multi-service application.
- [ ] Package deployments with Helm.
- [ ] Configure Services and Ingress.
- [ ] Configure resource requests, limits, and health probes.
- [ ] Add Prometheus and Grafana monitoring.
- [ ] Demonstrate a rolling update and rollback.
- [ ] Document troubleshooting examples and architecture.

**📺 YouTube search:** `kubernetes project for portfolio` · `helm prometheus grafana kubernetes`

**🤖 AI prompts:**

- *"Review my Kubernetes manifests and Helm chart before I publish them."*
- *"Ask me to demo a rolling update and rollback, and question each step."*

### 4. Documentation & GitHub Presentation

**Objective:** Make projects understandable and easy for another engineer to review.

**Practice exercises:**

- [ ] Publish clean repositories on GitHub.
- [ ] Write a README for each project.
- [ ] Include architecture diagrams.
- [ ] Explain prerequisites and setup steps.
- [ ] Document environment variables without exposing secrets.
- [ ] Include example pipeline runs, dashboards, or terminal output where useful.
- [ ] Add troubleshooting notes and known limitations.
- [ ] Verify that another person can follow the instructions.

**📺 YouTube search:** `github readme best practices` · `architecture diagram for readme`

**🤖 AI prompts:**

- *"Review my project README as if you were a hiring manager."*
- *"Check my repo for any secrets or sensitive values I forgot to remove."*

### 5. CV & Interview Preparation

**Objective:** Explain your practical skills clearly and prepare for entry-level technical interviews.

**Practice exercises:**

- [ ] Update your CV with relevant skills and project outcomes.
- [ ] Describe your role and technical decisions in each project.
- [ ] Practice Linux and networking questions.
- [ ] Practice Docker and GitLab CI/CD questions.
- [ ] Practice AWS and IAM questions.
- [ ] Practice Terraform and Ansible questions.
- [ ] Practice Kubernetes and monitoring questions.
- [ ] Explain how you investigate a failed deployment.
- [ ] Complete mock technical interviews.
- [ ] Prepare concise examples of problems you solved.

**📺 YouTube search:** `devops interview questions` · `junior devops engineer interview`

**🤖 AI prompts:**

- *"Act as an interviewer for a junior DevOps role. Ask one question at a time and score my answers."*
- *"Help me rewrite my CV project bullets to show results, without exaggerating."*

### 6. Job Search

**Objective:** Start applying and improve based on feedback.

**Practice exercises:**

- [ ] Identify junior DevOps Engineer, Cloud Engineer, and related infrastructure roles.
- [ ] Compare job descriptions and identify recurring skill requirements.
- [ ] Tailor your CV to relevant roles without exaggerating experience.
- [ ] Apply consistently to suitable openings.
- [ ] Track applications and interview feedback.
- [ ] Identify knowledge gaps from interviews and update your practice plan.

**📺 YouTube search:** `junior devops job search tips` · `devops resume tips`

**🤖 AI prompts:**

- *"Compare these job descriptions and list the skills that appear most often."*
- *"Based on my interview feedback, update my practice plan."*

**Monthly deliverables:**

- [ ] Three documented portfolio projects.
- [ ] Updated CV and GitHub profile.
- [ ] Interview preparation notes.
- [ ] A job application tracker.

---

## Weekly Study Routine

| Day | Time | Focus |
| --- | --- | --- |
| Monday | 6:00–8:30 PM | 📺 Watch 1–2 YouTube lessons for the current objective, then ask AI to explain anything unclear |
| Tuesday | 6:00–8:30 PM | 🛠️ Do the practice exercises yourself; ask AI for hints, not full answers |
| Wednesday | 9:30–10:00 PM *(optional)* | Review notes; ask AI for a 5-question quiz |
| Thursday | 9:30–10:00 PM *(optional)* | Ask AI for a broken-lab scenario and troubleshoot it |
| Friday | 9:30–10:00 PM *(optional)* | Review progress and plan next steps |
| Saturday | 2 hours | Portfolio project work; ask AI to review your code/config |
| Sunday | Rest | No required study |

The committed core schedule is approximately **7 hours per week**. Optional weekday reviews add up to 1.5 hours.

## Study Method: YouTube + AI

Each learning objective follows the same loop:

1. **Watch (YouTube, 20–45 min):** Pick *one* good video for the objective. Type along in your own lab instead of just watching. Pause and rewind freely.
2. **Clarify (AI):** Ask AI to explain anything you didn't understand, in simpler words or with a different example.
3. **Practice (your lab):** Do the checklist exercises *without* the video open. Ask AI for hints only when stuck for 15+ minutes.
4. **Break it (AI):** Ask AI to give you a realistic failure scenario, then fix it yourself.
5. **Test (AI):** Ask AI to quiz you. If you score under ~80%, rewatch or repeat the lab.
6. **Document:** Write your own notes — commands, configs, what went wrong, how you fixed it.

**YouTube tips:**

- Prefer videos from the last 1–2 years. Tools change (for example, GitLab Runner registration and AWS console layouts have changed), so if a video doesn't match what you see, check the official docs or ask AI what's different.
- Avoid "tutorial hell": one or two videos per objective is enough. Building and breaking things teaches more than watching more videos.
- Watch at 1.25× for review, normal speed for new material.
- Save useful videos in a playlist per month so you can rewatch them.

**AI tips:**

- Paste the objective and checklist from this file so the AI knows exactly where you are.
- Say "hints only" when practicing, and "full explanation" when reviewing.
- Paste error messages and logs (with secrets removed) for troubleshooting help.
- Ask AI to check your understanding: "Let me explain X, tell me what I got wrong."

## How to Work Through Each Learning Objective

Use this sequence for each objective:

1. **Learn:** Understand what the technology or concept is, why it exists, and where it is used.
2. **Practice:** Complete the exercises yourself in a lab.
3. **Troubleshoot:** Investigate a failure or deliberately break a safe lab setup and repair it.
4. **Document:** Record commands, configurations, decisions, and lessons learned.
5. **Explain:** Describe what you built and why, without relying entirely on notes.

Do not mark an exercise complete just because it worked once. Aim to explain it, reproduce it, and troubleshoot common problems independently.

## Using an AI Coach

Use AI as a tutor and troubleshooting partner, not as a replacement for understanding.

- Ask for explanations matched to your current level.
- Request hints before asking for a complete solution.
- Ask AI to review configurations and explain potential problems.
- Use AI to generate safe lab scenarios and troubleshooting exercises.
- Ask for short knowledge checks after each learning objective.
- Make sure you can explain, modify, and rebuild anything you use.
- Never paste production passwords, private SSH keys, API tokens, or other sensitive credentials into an AI chat.
- For AWS practice, monitor costs and delete resources you no longer need.

### Reusable AI Coach Prompt

Copy and paste this at the start of each month:

```text
You are my Senior Cloud / DevOps Engineering Mentor. Guide me through the current month's learning objectives one at a time.

My background includes Docker, Cloudflare, DNS, bot filtering, SSL/HTTPS, Nginx, SSH-based VPS deployments, and GitLab CI/CD using shared runners. I want to build on these skills and learn the missing areas systematically. I am learning with YouTube videos and you. I will tell you which video or topic I just watched, and you help me understand it, practice it and test it.

For each learning objective:

1. Explain the concepts in plain language and connect them to real-world DevOps work.
2. Check what I already understand before teaching advanced details.
3. Give me practical exercises with clear expected outcomes.
4. Give hints before revealing complete solutions.
5. Review my commands, YAML, scripts, and configuration files when I share them.
6. Give me realistic troubleshooting scenarios.
7. Test my understanding with questions and ask me to explain my decisions.
8. Track which exercises I have completed and identify what needs more practice.
9. If something from a YouTube video seems outdated, tell me what has changed.

Do not rush me to the next objective if I cannot explain or reproduce the current one. Do not encourage blind copy-pasting. Remind me to protect credentials and avoid unnecessary cloud costs.
```

## Monthly Review

At the end of each month, answer these questions:

- [ ] Did I complete the month's important learning objectives?
- [ ] Can I explain the key concepts without copying notes?
- [ ] Can I repeat the main lab from a clean starting point?
- [ ] Did I troubleshoot at least one realistic failure?
- [ ] Did I document the work and update my portfolio?
- [ ] What needs more practice before moving on?

**Reminder:** This roadmap is a structured target, not a guarantee of job readiness by a particular date. Adjust the pace when a topic needs more practice. Strong fundamentals and the ability to troubleshoot matter more than rushing through every checkbox.
