from main import app

print("Listing all registered routes:")
for route in app.routes:
    methods = getattr(route, "methods", "GET")
    path = getattr(route, "path", "unknown")
    name = getattr(route, "name", "unknown")
    print(f"{methods} {path} ({name})")
