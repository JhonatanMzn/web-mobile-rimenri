import { defineAuth, defineBackend } from '@aws-amplify/backend';

const backend = defineBackend({
  auth: defineAuth({
    loginWith: {
      email: true,
    },
  }),
});

export default backend;
