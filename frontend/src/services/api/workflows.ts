import { apiClient, initializeSanctumCsrf } from '@/services/api/client';

export type WorkflowSubmission = {
  id: number;
  reference: string;
  type: 'HKI' | 'Co-Branding' | 'TAKON';
  status: string;
  applicant: string;
  email: string;
  phone: string;
  title: string | null;
  note: string | null;
  createdAt: string;
  updatedAt: string;
  history: Array<{ status: string; note: string | null; at: string }>;
  documents: Array<{ name: string; downloadUrl: string }>;
  [field: string]: unknown;
};

export type TrackedSubmission = Pick<
  WorkflowSubmission,
  'reference' | 'type' | 'title' | 'status' | 'note' | 'updatedAt' | 'history'
>;

export type TakonMessage = {
  id: number;
  reference: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  state: string;
  createdAt: string;
};

export type BimtekEvent = {
  id: number;
  title: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  location: string;
  capacity: number | null;
  requirements: string | null;
  is_published: boolean;
};

export type BimtekParticipant = {
  id: number;
  registration_id: string;
  event_type: string;
  event_external_id: string;
  training_topic: string;
  certificate_name: string;
  nik: string;
  gender: string;
  phone: string;
  email: string;
  region: string;
  participant_category: string;
  organization: string | null;
  business_sector: string | null;
  registration_status: string;
  attendance_status: string;
  pre_test: string | null;
  post_test: string | null;
  score_gain: string | null;
  questionnaire_status: string;
  pass_status: string;
  certificate_number: string | null;
};

export type BimtekEvaluation = {
  id: number;
  evaluation_id: string;
  participant_registration_id: string;
  participant_name: string;
  average_score: string;
  follow_up_plan: string;
  advanced_support_needed: string;
  feedback: string | null;
};

export type KikEntry = {
  id: number;
  id_kik: string;
  category: string;
  sub_category: string;
  name: string;
  other_name: string | null;
  status: 'Draft' | 'Terverifikasi' | 'Dipublikasikan';
  regency: string;
  district: string;
  village: string;
  community: string;
  latitude: string | null;
  longitude: string | null;
  distribution_scope: string;
  description: string;
  visual_file: string;
  supporting_document: string | null;
  data_entry_person: string;
  verifier: string;
};

type DataEnvelope<T> = { data: T };

function unwrap<T>(payload: DataEnvelope<T>): T {
  return payload.data;
}

export async function createSubmission(form: FormData, type: 'HKI' | 'Co-Branding' | 'TAKON') {
  await initializeSanctumCsrf();
  const isQuestion = type === 'TAKON';
  const endpoint = isQuestion ? '/questions' : '/submissions';
  if (!isQuestion) form.set('type', type);
  const { data } = await apiClient.post<DataEnvelope<WorkflowSubmission>>(endpoint, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return unwrap(data);
}

export async function trackSubmissions(query: string) {
  const { data } = await apiClient.get<DataEnvelope<TrackedSubmission[]>>('/submissions/track', {
    params: { query },
  });
  return unwrap(data);
}

export async function fetchAdminSubmissions() {
  const { data } = await apiClient.get<DataEnvelope<WorkflowSubmission[]>>('/admin/submissions');
  return unwrap(data);
}

export async function exportAdminSubmissions() {
  const response = await apiClient.get<Blob>('/admin/submissions/export', {
    responseType: 'blob',
  });
  const url = URL.createObjectURL(response.data);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `register-permohonan-bpki-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export async function fetchAdminQuestions() {
  const { data } = await apiClient.get<DataEnvelope<TakonMessage[]>>('/admin/questions');
  return unwrap(data);
}

export async function updateSubmissionStatus(id: number, status: string, note: string) {
  await initializeSanctumCsrf();
  const { data } = await apiClient.patch<DataEnvelope<WorkflowSubmission>>(
    `/admin/submissions/${id}`,
    { status, note },
  );
  return unwrap(data);
}

export async function updateQuestionStatus(id: number, status: string) {
  await initializeSanctumCsrf();
  await apiClient.patch(`/admin/questions/${id}`, { status });
}

export async function fetchBimtekEvents(admin = false) {
  const path = admin ? '/admin/bimtek-events' : '/bimtek-events';
  const { data } = await apiClient.get<DataEnvelope<BimtekEvent[]>>(path);
  return unwrap(data);
}

export async function saveBimtekEvent(event: Omit<BimtekEvent, 'id'>, id?: number) {
  await initializeSanctumCsrf();
  const { data } = id
    ? await apiClient.put<DataEnvelope<BimtekEvent>>(`/admin/bimtek-events/${id}`, event)
    : await apiClient.post<DataEnvelope<BimtekEvent>>('/admin/bimtek-events', event);
  return unwrap(data);
}

export async function deleteBimtekEvent(id: number) {
  await initializeSanctumCsrf();
  await apiClient.delete(`/admin/bimtek-events/${id}`);
}

export async function fetchAdminBimtekParticipants() {
  const { data } = await apiClient.get<DataEnvelope<BimtekParticipant[]>>('/admin/bimtek-participants');
  return unwrap(data);
}

export async function fetchAdminBimtekEvaluations() {
  const { data } = await apiClient.get<DataEnvelope<BimtekEvaluation[]>>('/admin/bimtek-evaluations');
  return unwrap(data);
}

export async function fetchAdminKikEntries() {
  const { data } = await apiClient.get<DataEnvelope<KikEntry[]>>('/admin/kik');
  return unwrap(data);
}

export async function fetchPublicKikEntries() {
  const { data } = await apiClient.get<DataEnvelope<KikEntry[]>>('/kik');
  return unwrap(data);
}

export async function updateKikStatus(id: number, status: KikEntry['status']) {
  await initializeSanctumCsrf();
  const { data } = await apiClient.patch<DataEnvelope<KikEntry>>(`/admin/kik/${id}`, { status });
  return unwrap(data);
}
