# Lesson 2 — Variables, Outputs & Dependencies

[Course index](./README.md) · [All courses](../README.md)

**Objective:** Make infrastructure configurations reusable and understandable.

## 1. Core concepts

Input variables parameterize configuration; locals calculate values; outputs expose useful attributes. Resource references create dependency edges; depends_on is for hidden dependencies. Sensitive outputs are hidden in CLI but may remain in state.

## 2. Guided lab

Extend local example with a typed variable filename, a local content string, and output referencing local_file resource. Run `terraform plan -var='filename=lab.txt'`. Make a second resource depend on the first by referencing its attribute.

**Before running:** use a disposable environment, substitute your own lab-only placeholders, check versions against the official documentation, and record the output. Some examples are snippets or steps rather than complete scripts.

## 3. Independent practice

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

## 4. Troubleshooting exercise

Unexpected ordering: inspect actual references, dependency graph and hidden dependencies; avoid unnecessary depends_on.

Try a diagnosis before reading the guidance; record symptoms, commands, cause and fix. Restore the known-good lab state.

## 5. Knowledge check

1. Input vs local vs output?
2. Is sensitive output encrypted?
3. How are dependencies inferred?

<details>
<summary>Answer guide (open after attempting)</summary>

External value vs derived value vs exposed result; no; resource attribute references.

</details>

## 6. Completion evidence

- [ ] I can explain the key concepts without notes.
- [ ] I completed the roadmap exercises and saved sanitized evidence or documented any skipped paid/unsupported lab.
- [ ] I diagnosed and repaired the failure.
- [ ] I answered the quiz and reviewed mistakes.
- [ ] I cleaned up lab resources and wrote my own notes.

Official reference: https://developer.hashicorp.com/terraform/docs
