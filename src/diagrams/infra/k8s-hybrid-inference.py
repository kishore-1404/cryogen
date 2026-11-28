import os
from diagrams import Cluster, Diagram, Edge
from diagrams.k8s.compute import Pod
from diagrams.k8s.network import Ingress, Service
from diagrams.onprem.database import PostgreSQL
from diagrams.onprem.inmemory import Redis
from diagrams.onprem.monitoring import Grafana, Prometheus
from diagrams.onprem.queue import Kafka

out_path = os.environ.get("CRYOGEN_VIZ_OUT", "k8s-hybrid-inference")

graph_attr = {
    "fontsize": "13",
    "fontname": "IBM Plex Sans",
    "bgcolor": "transparent",
    "pad": "0.35",
}

with Diagram(
    "Hybrid Kubernetes LLM Inference Topology",
    filename=out_path,
    outformat="png",
    show=False,
    direction="LR",
    graph_attr=graph_attr,
):
    ingress = Ingress("API Ingress")
    router = Service("Prefix-Aware Router")

    with Cluster("GPU Worker Pool"):
        vllm_a = Pod("vLLM Replica A")
        vllm_b = Pod("vLLM Replica B")

    with Cluster("Shared State & Telemetry"):
        kv = Redis("KV-Cache Index")
        events = Kafka("Usage Stream")
        db = PostgreSQL("Audit Ledger")
        prom = Prometheus("Prometheus")
        graf = Grafana("Grafana")

    ingress >> router
    router >> Edge(label="prefix hit") >> vllm_a
    router >> Edge(label="fallback") >> vllm_b
    vllm_a >> kv
    vllm_b >> kv
    router >> events >> db
    vllm_a >> prom >> graf
