variable "project"       { type = string  default = "sizzling-bites" }
variable "region"        { type = string  default = "ap-south-1" }        # Mumbai (closest AWS region to Karachi)
variable "instance_type" { type = string  default = "t3.small" }
variable "ami_id"        { type = string  description = "Ubuntu 24.04 AMI id for your region" }
variable "key_name"      { type = string  description = "Existing EC2 key pair name for SSH" }
variable "ssh_cidr"      { type = list(string) default = ["0.0.0.0/0"] }  # tighten to your IP
