FROM nginx:1.21-alpine

# Remove default nginx configuration
# RUN rm /etc/nginx/nginx.conf

# Copy our custom nginx configuration
# COPY nginx.conf /etc/nginx/nginx.conf

# Copy static website files
COPY public/ /usr/share/nginx/html/

# Set proper permissions for web content
RUN chmod -R 755 /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx (daemon off keeps it running in foreground)
CMD ["nginx", "-g", "daemon off;"]

