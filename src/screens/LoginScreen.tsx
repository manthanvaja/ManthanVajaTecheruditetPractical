import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { COLORS, FONTS, SPACING, globalStyles } from '../styles/global';
import { useDispatch } from 'react-redux';
import { setToken } from '../store/authSlice';
import { useNavigation } from '@react-navigation/native';

const LoginScreen: React.FC = () => {
  const [email, setEmail] = useState(''); // testpracticaluser001@mailinator.com
  const [password, setPassword] = useState(''); // Test@123
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const handleSignIn = async () => {
    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);
      console.log('Form Data:', formData);

      const response = await fetch(
        'http://3.7.81.243/projects/plie-api/public/api/login',
        {
          method: 'POST',
          body: formData,
        },
      );
      const data = await response.json();
      console.log('Data:', data);

      if (data.data.token) {
        dispatch(setToken(data.data.token));
        navigation.navigate('MainTabNavigator');
      } else {
        console.log('Login failed:', data.message);
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.title}>Plié</Text>
        <FontAwesome5
          name="image"
          size={50}
          color={COLORS.black}
          style={styles.mountainIcon}
        />{' '}
        {/* Or use <Image source={require('../assets/mountain.png')} style={styles.mountainImage} /> */}
      </View>
      <View style={globalStyles.container}>
        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Email</Text>
          <CustomInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <CustomInput
            placeholder="Password"
            secureTextEntry
            showEye
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          <CustomButton title="Sign In" onPress={handleSignIn} />

          <Text style={styles.signUpText}>
            Not a member? <Text style={styles.signUpLink}>Sign Up Here</Text>
          </Text>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <Text style={styles.orText}>or Sign In with:</Text>
            <View style={styles.divider} />
          </View>

          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialButton}>
              <FontAwesome5
                name="google"
                size={30}
                color={COLORS.black}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <FontAwesome5
                name="apple"
                size={30}
                color={COLORS.black}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <FontAwesome5 name="facebook" size={30} color="#3b5998" />
            </TouchableOpacity>
          </View>

          <TouchableOpacity>
            <Text style={styles.guestText}>Enter as Guest</Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    flex: 0.5,
    backgroundColor: COLORS.backgroundGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: COLORS.black,
    fontSize: 48,
    fontWeight: 'bold',
  },
  mountainIcon: {
    marginTop: SPACING.large,
  },
  formContainer: {
    flex: 0.6,
    padding: SPACING.large,
  },
  label: {
    ...FONTS.label,
    marginBottom: SPACING.small,
    color: COLORS.black,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    color: COLORS.gray,
    marginBottom: SPACING.medium,
  },
  signUpText: {
    textAlign: 'center',
    color: COLORS.gray,
    marginBottom: SPACING.large,
  },
  signUpLink: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.large,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gray,
  },
  orText: {
    color: COLORS.gray,
    marginHorizontal: SPACING.small,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: SPACING.large,
  },
  socialButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 8,
    padding: SPACING.small,
    marginHorizontal: SPACING.small,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  guestText: {
    textAlign: 'center',
    color: COLORS.gray,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
