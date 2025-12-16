from rest_framework import serializers
from .models import Company
from django.core.validators import URLValidator
from django.core.exceptions import ValidationError

class CompanySerializer(serializers.ModelSerializer):
    class Meta:
        model = Company
        fields = '__all__'
        read_only_fields = ('created_time',)

    def validate_company_name(self, value):
        if len(value.strip()) < 5:
            raise serializers.ValidationError("Company name must be at least 5 characters.")
        return value.strip()

    def validate_email_id(self, value):
        return value.strip()

    def validate_website(self, value):
        if value in (None, ''):
            return value
        validator = URLValidator()
        try:
            validator(value)
        except ValidationError:
            raise serializers.ValidationError("Enter a valid URL (include http/https).")
        return value

    def validate_company_code(self, value):
        if not value:
            return value
        qs = Company.objects.filter(company_code=value)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError("Company code must be unique.")
        return value
