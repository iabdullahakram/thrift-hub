resource "random_string" "resource_suffix" {
  length  = 6
  lower   = true
  upper   = false
  numeric = true
  special = false
}

resource "azurerm_container_registry" "main" {
  name                = "${substr(replace(lower(var.project_name), "-", ""), 0, 30)}${substr(replace(lower(var.environment), "-", ""), 0, 7)}${random_string.resource_suffix.result}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "Basic"
  admin_enabled       = false
}

resource "azurerm_container_app_environment" "main" {
  name                = "${var.project_name}-${var.environment}-cae"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
}
