terraform {
  backend "s3" {
    bucket  = "dbs-ppe-commerce-tfstate"
    key     = "commerce/ppe/terraform.tfstate"
    region  = "us-east-1"
    encrypt = true
  }

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  default_tags {
    tags = {
      Project = "Commerce3"
    }
  }
}
