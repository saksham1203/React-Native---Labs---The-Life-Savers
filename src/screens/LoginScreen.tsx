import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useCallback, useState } from "react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface LoginFormInput {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

const Login: React.FC = () => {
  const navigation = useNavigation();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormInput>({ mode: "onChange" });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev);
  }, []);

  const onSubmit: SubmitHandler<LoginFormInput> = async (data) => {
    setIsFormSubmitted(true);
    setIsLoading(true);

    try {
      let identifier = data.identifier.trim();
      if (/^\d{10}$/.test(identifier)) {
        identifier = `+91${identifier}`;
      }
      const updatedData = { ...data, identifier };

      // TODO: Replace alert with your login API logic
      Alert.alert("Form Submitted", JSON.stringify(updatedData, null, 2));

      setIsLoading(false);
      setIsFormSubmitted(false);
    } catch (error) {
      setIsLoading(false);
      setIsFormSubmitted(false);
      console.error("Submit failed:", error);
      Alert.alert("Error", "Submit failed. Please try again.");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Login</Text>
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          <Text style={styles.welcomeText}>
            Welcome back, <Text style={styles.highlight}>Life Saver</Text>
          </Text>

          {/* Divider with text */}
          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.dividerText}>Use email or mobile number to login</Text>
            <View style={styles.divider} />
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Identifier */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email or Mobile Number</Text>
              <Controller
                control={control}
                name="identifier"
                rules={{
                  required: "Email or mobile number is required",
                  validate: (value) => {
                    const cleanedValue = value.replace(/\D/g, "");
                    const hasCountryCode = value.startsWith("+91");
                    if (hasCountryCode && value.length > 13) {
                      return "Please enter valid mobile number";
                    }
                    if (!hasCountryCode && cleanedValue.length > 10) {
                      return "Mobile number cannot be more than 10 digits";
                    }
                    return true;
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.input, errors.identifier && styles.inputError]}
                    placeholder="Enter your email or mobile number"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                    accessible
                    accessibilityLabel="Email or Mobile Number input"
                  />
                )}
              />
              {errors.identifier && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.identifier.message}
                </Text>
              )}
            </View>

            {/* Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.passwordContainer}>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters long",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[styles.input, errors.password && styles.inputError, { flex: 1 }]}
                      placeholder="Enter your password"
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                      accessible
                      accessibilityLabel="Password input"
                    />
                  )}
                />
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.eyeIcon}
                  accessibilityLabel={showPassword ? "Hide password" : "Show password"}
                  accessible
                >
                  {showPassword ? (
                    <Ionicons name="eye-off" size={24} color="gray" />
                  ) : (
                    <Ionicons name="eye" size={24} color="gray" />
                  )}
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text style={styles.errorText} accessibilityRole="alert">
                  {errors.password.message}
                </Text>
              )}
            </View>

            {/* Remember me and Forgot password */}
            <View style={styles.optionsContainer}>
              <Controller
                control={control}
                name="rememberMe"
                render={({ field: { value, onChange } }) => (
                  <TouchableOpacity
                    style={styles.checkboxContainer}
                    onPress={() => onChange(!value)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: value }}
                  >
                    <View style={[styles.checkbox, value && styles.checkboxChecked]}>
                      {value && <Ionicons name="checkmark" size={16} color="white" />}
                    </View>
                    <Text style={styles.checkboxLabel}>Remember me</Text>
                  </TouchableOpacity>
                )}
              />

              <TouchableOpacity
                onPress={() => navigation.navigate("ForgotPassword" as never)}
                accessibilityRole="button"
              >
                <Text style={styles.forgotPasswordText}>Forgot your password?</Text>
              </TouchableOpacity>
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmit(onSubmit)}
              disabled={!isValid || isFormSubmitted}
              style={[
                styles.submitButton,
                (!isValid || isFormSubmitted) && styles.submitButtonDisabled,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !isValid || isFormSubmitted }}
            >
              {isLoading ? (
                <>
                  <ActivityIndicator
                    size="small"
                    color="white"
                    style={{ marginRight: 10 }}
                  />
                  <Text style={styles.buttonText}>Logging in...</Text>
                </>
              ) : (
                <Text style={styles.buttonText}>Log in</Text>
              )}
            </TouchableOpacity>

            {/* Signup Section */}
            <View style={styles.signupContainer}>
              <View style={styles.divider} />
              <Text style={styles.signupText}>
                Don't have an account?{" "}
                <Text
                  style={styles.signupLink}
                  onPress={() => navigation.navigate("Register" as never)}
                  accessibilityRole="link"
                >
                  Sign up
                </Text>
              </Text>
              <View style={styles.divider} />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    paddingVertical: 64,
    paddingHorizontal: 24,
    flexGrow: 1,
    justifyContent: "center",
  },
  headerContainer: {
    backgroundColor: "transparent",
    marginBottom: 20,
  },
  headerText: {
    fontSize: 36,
    fontWeight: "800",
    textAlign: "center",
    color: "#dc2626", // red-600
  },
  contentContainer: {
    backgroundColor: "white",
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 24,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 6,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#374151", // gray-800
    marginBottom: 20,
  },
  highlight: {
    color: "#dc2626",
    fontWeight: "800",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#d1d5db", // gray-300
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 14,
    color: "#4b5563", // gray-600
  },
  formContainer: {
    marginTop: 8,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "white",
  },
  inputError: {
    borderColor: "#dc2626",
  },
  errorText: {
    marginTop: 4,
    color: "#dc2626",
    fontSize: 12,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeIcon: {
    paddingLeft: 8,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    height: 20,
    width: 20,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxChecked: {
    backgroundColor: "#dc2626",
    borderColor: "#dc2626",
  },
  checkboxLabel: {
    marginLeft: 8,
    fontSize: 14,
    color: "#374151",
  },
  forgotPasswordText: {
    fontSize: 14,
    color: "#dc2626",
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: "#dc2626",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    shadowColor: "#dc2626",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 18,
  },
  signupContainer: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  signupText: {
    color: "#4b5563",
    fontSize: 14,
  },
  signupLink: {
    color: "#dc2626",
    fontWeight: "bold",
  },
});
