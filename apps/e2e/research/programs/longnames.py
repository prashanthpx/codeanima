class AbstractConfigurationProviderBase:
    def describe_configuration_source(self):
        return "base"


class EnvironmentVariableConfigurationProvider(AbstractConfigurationProviderBase):
    def __init__(self, environment_variable_prefix):
        self.environment_variable_prefix = environment_variable_prefix

    def describe_configuration_source(self):
        return "env:" + self.environment_variable_prefix


class Db(AbstractConfigurationProviderBase):
    pass


production_environment_configuration_provider = EnvironmentVariableConfigurationProvider("CODEANIMA_PRODUCTION_")
db = Db()
print(production_environment_configuration_provider.describe_configuration_source())
print(db.describe_configuration_source())
