import os
from diagrams import Cluster, Diagram, Edge
from diagrams.aws.compute import EKS
from diagrams.aws.database import RDS
from diagrams.aws.integration import SQS
from diagrams.aws.management import Cloudwatch
from diagrams.aws.network import CloudFront, ELB
from diagrams.saas.cdn import Cloudflare

out_path = os.environ.get("CRYOGEN_VIZ_OUT", "aws-payment-cloud")

graph_attr = {
    "fontsize": "13",
    "fontname": "IBM Plex Sans",
    "bgcolor": "transparent",
    "pad": "0.35",
    "splines": "ortho",
}

with Diagram(
    "Cloud Payment Infrastructure (AWS + Edge)",
    filename=out_path,
    outformat="png",
    show=False,
    direction="LR",
    graph_attr=graph_attr,
):
    edge = Cloudflare("Cloudflare WAF / DNS")
    cdn = CloudFront("Edge Static Assets")

    with Cluster("AWS VPC (us-east-1)"):
        lb = ELB("Application LB")

        with Cluster("EKS Compute Cluster"):
            api = EKS("Payment API")
            worker = EKS("Settlement Workers")

        with Cluster("Stateful & Messaging"):
            db = RDS("PostgreSQL Primary")
            queue = SQS("Settlement Queue")

        obs = Cloudwatch("Metrics & Traces")

    edge >> cdn
    edge >> Edge(label="mTLS") >> lb >> api
    api >> db
    api >> queue >> worker >> db
    api >> obs
    worker >> obs
