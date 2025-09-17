# Use official MySQL image as base
FROM mysql:8.0

# Set environment variables for MySQL
ENV MYSQL_DATABASE=contact_db
ENV MYSQL_USER=app_user
ENV MYSQL_PASSWORD=secure_password
ENV MYSQL_ROOT_PASSWORD=root_password

# Copy initialization script
# COPY init.sql /docker-entrypoint-initdb.d/

# Expose MySQL port
EXPOSE 3306

# The official MySQL image automatically runs mysqld
# No need for custom CMD instruction
