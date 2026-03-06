variable "aws_region" {
  type    = string
  default = "us-east-1"
}

variable "vpc_cidr" {
  type    = string
  default = "10.42.0.0/16"
}

variable "public_subnet_cidrs" {
  type    = list(string)
  default = ["10.42.1.0/24", "10.42.2.0/24"]
}

variable "db_name" {
  type    = string
  default = "user_life_service"
}

variable "db_username" {
  type    = string
  default = "uls_admin"
}

variable "db_password" {
  type      = string
  sensitive = true
}
