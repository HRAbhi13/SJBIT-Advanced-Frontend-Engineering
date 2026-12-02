#!/usr/bin/env bash
set -e
echo "====================================================================="
<<<<<<< HEAD
echo " SJBIT DAY 2 - STUDENT LABS SETUP & LAUNCH (Mac / Linux)"
echo " React Core Mechanics, State, Events, Forms & LocalStorage"
echo "====================================================================="

echo "[1/4] Checking Node.js and npm..."
node -v
npm -v

echo "[2/4] Verifying node_modules..."
if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install --no-audit --no-fund
else
    echo "[OK] node_modules already installed."
fi

chmod -R +x node_modules/.bin 2>/dev/null || true

echo "[3/4] Checking TypeScript types..."
npx tsc --noEmit || echo "[INFO] TypeScript check finished."

echo "[4/4] Starting Day 2 Hands-On Labs..."
echo "Opening http://localhost:5173/?lab=1 ..."
node ./node_modules/vite/bin/vite.js --open /?lab=1
=======
echo " SJBIT DAY 1 - STUDENT WORKSPACE SETUP AUTOMATION"
echo " Advanced Frontend Engineering - ParvaM Consul-tech Pvt. Ltd."
echo "====================================================================="

echo "[1/5] Checking Node.js and npm..."
node -v
npm -v

echo "[2/5] Setting up environment configuration..."
if [ ! -f .env ] && [ -f .env.example ]; then
    cp .env.example .env
    echo "[OK] Created .env"
fi

echo "[3/5] Installing npm dependencies..."
npm install --no-audit --no-fund

echo "[4/5] Checking TypeScript types..."
npx tsc --noEmit || echo "[INFO] TypeScript checks finished."

echo "[5/5] Testing production build..."
npm run build

echo "====================================================================="
echo " SUCCESS! Day 1 Student Workspace ready."
echo " Run: npm run dev"
echo "====================================================================="
>>>>>>> 68cefc1b06af2e6809becc9699f05019c0eba123
