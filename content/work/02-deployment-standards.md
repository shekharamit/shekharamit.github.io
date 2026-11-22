---
title: Containerized ML deployment standard for a bank
org: PNC Bank (via Synechron)
year: 2021–23
order: 2
metric: Millions in annual losses avoided
tags: [Kubernetes, TF Serving, FastAPI, Fraud]
---

**Problem.** Models were being built faster than they could be deployed, and each team
shipped them differently.

**Approach.** I set the organizational standard for containerized ML serving on Kubernetes
with TensorFlow Serving and FastAPI, and evaluated Kubeflow, MLflow and OpenShift as the
surrounding platform.

**Outcome.** The same pattern carried ML into customer-facing systems that prevent fraud and
penalties, protecting against potential losses in the millions every year.
