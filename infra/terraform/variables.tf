variable "location" {
  description = "Azure region for the resources."
  type        = string
  default     = "eastus"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"

  validation {
    condition     = can(regex("^[A-Za-z0-9-]+$", var.environment))
    error_message = "environment may contain only letters, numbers, and hyphens."
  }
}

variable "project_name" {
  description = "Project name used in Azure resource names."
  type        = string
  default     = "thrift-hub"

  validation {
    condition     = can(regex("^[A-Za-z0-9-]+$", var.project_name))
    error_message = "project_name may contain only letters, numbers, and hyphens."
  }
}

variable "postgres_admin_login" {
  description = "Administrator login for the PostgreSQL Flexible Server."
  type        = string
  default     = "thriftadmin"
}

variable "postgres_admin_password" {
  description = "Administrator password for the PostgreSQL Flexible Server."
  type        = string
  sensitive   = true
}
