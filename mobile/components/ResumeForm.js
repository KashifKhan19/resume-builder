import React from 'react';
import { ScrollView, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Formik } from 'formik';
import * as Yup from 'yup';

const ResumeForm = () => {
  const router = useRouter();
  return (
    <Formik
      initialValues={{ name: '', email: '', phone: '', summary: '', skills: '' }}
      validationSchema={Yup.object({
        name: Yup.string().required('Name is required'),
        email: Yup.string().email('Invalid email address').required('Email is required'),
        phone: Yup.string().required('Phone number is required'),
        summary: Yup.string().required('Summary is required'),
        skills: Yup.string().required('Skills are required'),
      })}
      onSubmit={(values) => {
        router.push({ pathname: '/resume', params: values });
      }}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
        <ScrollView contentContainerStyle={styles.form}>
          <TextInput
            placeholder="Name"
            onChangeText={handleChange('name')}
            onBlur={handleBlur('name')}
            value={values.name}
            style={styles.input}
          />
          {touched.name && errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}
          <TextInput
            placeholder="Email"
            onChangeText={handleChange('email')}
            onBlur={handleBlur('email')}
            value={values.email}
            style={styles.input}
          />
          {touched.email && errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
          <TextInput
            placeholder="Phone"
            onChangeText={handleChange('phone')}
            onBlur={handleBlur('phone')}
            value={values.phone}
            style={styles.input}
          />
          {touched.phone && errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}
          <TextInput
            placeholder="Summary"
            onChangeText={handleChange('summary')}
            onBlur={handleBlur('summary')}
            value={values.summary}
            style={styles.input}
          />
          {touched.summary && errors.summary ? <Text style={styles.error}>{errors.summary}</Text> : null}
          <TextInput
            placeholder="Skills"
            onChangeText={handleChange('skills')}
            onBlur={handleBlur('skills')}
            value={values.skills}
            style={styles.input}
          />
          {touched.skills && errors.skills ? <Text style={styles.error}>{errors.skills}</Text> : null}
          <Button onPress={handleSubmit} title="Generate Resume" />
        </ScrollView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  form: {
    padding: 20,
  },
  error: {
    color: '#b00020',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
});

export default ResumeForm;
