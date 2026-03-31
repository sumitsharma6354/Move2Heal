FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Run initial training if needed (or we can just let startup event handle it)

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--reload"]
