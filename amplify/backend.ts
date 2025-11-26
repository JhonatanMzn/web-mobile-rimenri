import { defineBackend } from '@aws-amplify/backend';
import { auth } from './auth/resource.mts';

export const backend = defineBackend({ auth });
