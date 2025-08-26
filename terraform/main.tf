provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  tags = {
    Name = "enterprise-app-server"
  }
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-backup"
  acl    = "private"
}

resource "aws_s3_bucket_versioning" "app_bucket_versioning" {
  bucket = aws_s3_bucket.app_bucket.id
  versioning_configuration {
    status = "Enabled"
  }
}

resource "aws_db_instance" "enterprise_db" {
  allocated_storage    = 20
  storage_type         = "gp2"
  engine               = "postgres"
  engine_version       = "12.4"
  instance_class       = "db.t2.micro"
  name                 = "enterprise_db"
  username             = "admin"
  password             = "password"
  parameter_group_name = "default.postgres12"
}