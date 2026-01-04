# Android Issue
## 1 KeyboardAvoidingView Issue in android (Extra Spacing in Bottom)
    - Go to : node_modules/react-native/Libraries/Components/Keyboard/KeyboardAvoidingView.js
    - Find : this._setBottom(height);
    - Replace With : this._setBottom(height < 50 ? 0 : height);