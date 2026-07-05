output "public_ip" {
  description = "Public IP of the app instance"
  value       = aws_instance.app.public_ip
}
output "ssh_command" {
  value = "ssh ubuntu@${aws_instance.app.public_ip}"
}
