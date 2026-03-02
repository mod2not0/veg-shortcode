#!/bin/bash

echo "🚀 Deploying to GitHub..."
echo ""

# Step 1: Authenticate (if needed)
echo "Step 1: Checking GitHub authentication..."
if ! gh auth status &>/dev/null; then
    echo "Not authenticated. Please login:"
    gh auth login
fi

# Step 2: Create repository
echo ""
echo "Step 2: Creating GitHub repository..."
gh repo create vegetable-voice-code \
    --public \
    --description "Voice-powered vegetable billing codes for retail stores" \
    --source=. \
    --remote=origin \
    --push

# Step 3: Instructions for GitHub Pages
echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "📝 Next steps:"
echo "1. Go to: https://github.com/mod2not0/vegetable-voice-code"
echo "2. Click 'Settings' tab"
echo "3. Click 'Pages' in left sidebar"
echo "4. Under 'Source', select:"
echo "   - Branch: main"
echo "   - Folder: /webapp"
echo "5. Click 'Save'"
echo ""
echo "🌐 Your app will be live at:"
echo "   https://mod2not0.github.io/vegetable-voice-code/"
echo ""
echo "⏱️  Wait 1-2 minutes for GitHub to build and deploy."
echo ""
