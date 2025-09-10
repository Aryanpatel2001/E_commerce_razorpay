import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    otpCode: { type: String },
    otpExpiresAt: { type: Date },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Clear expired OTP on save if needed
userSchema.methods.setOtp = function setOtp(code, ttlMs) {
  this.otpCode = code;
  this.otpExpiresAt = new Date(Date.now() + ttlMs);
};

userSchema.methods.clearOtp = function clearOtp() {
  this.otpCode = undefined;
  this.otpExpiresAt = undefined;
};

const User = mongoose.model('User', userSchema);

export default User;


