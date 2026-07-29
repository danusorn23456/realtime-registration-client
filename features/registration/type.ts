/** The fields a patient actually fills in. */
export type RegistrationValues = {
  first_name: string;
  middle_name?: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  phone_number: string;
  preferred_language: string;
  nationality: string;
  address: string;
  email: string;
  emergency_contact_name?: string;
  emergency_contact_relationship?: string;
};

/** Everything about a registration that isn't a patient-entered value. */
export type RegistrationMeta = {
  id: string;
  created_at: string;
  submited_at?: string;
  active_field?: string;
};

/** Flat shape used for local, editable form state (values + metadata merged). */
export type RegistrationFormValues = RegistrationMeta & RegistrationValues;

/** Wire shape the server sends for `registration_has_updated`: metadata kept apart from the patient-entered values. */
export type RegistrationSnapshot = RegistrationMeta & {
  values: RegistrationValues;
  errors: Partial<Record<keyof RegistrationValues, string>>;
};

export const defaultRegistrationFormValues: RegistrationFormValues = {
  id: '',
  first_name: '',
  middle_name: '',
  last_name: '',
  date_of_birth: '',
  gender: '',
  phone_number: '',
  preferred_language: '',
  nationality: '',
  address: '',
  email: '',
  emergency_contact_name: '',
  emergency_contact_relationship: '',
  created_at: '',
  active_field: '',
};

export type RegistrationField = keyof RegistrationFormValues;

export type RegistrationQueue = Pick<
  RegistrationFormValues,
  'id' | 'first_name' | 'last_name' | 'created_at' | 'active_field' | 'submited_at'
>;

/** One staff socket currently watching a registration, with its session color. */
export type StaffPresence = {
  socketId: string;
  color: string;
};
