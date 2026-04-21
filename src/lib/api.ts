export type Assessment = {
  id: string;
  student_name: string;
  school_unit: string;
  teacher_name: string;
  assessment_date: string;
  assessment_type: string;
  created_at: string;
  updated_at: string;
};

export type AssessmentResponse = {
  id: string;
  assessment_id: string;
  question_number: number;
  response_data: Record<string, unknown>;
  observations: string;
  created_at: string;
  updated_at: string;
};

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  createAssessment: (data: {
    student_name: string;
    school_unit: string;
    teacher_name: string;
    assessment_date: string;
    assessment_type?: string;
  }) =>
    request<Assessment>('/api/assessments', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAssessments: () => request<Assessment[]>('/api/assessments'),

  saveResponse: (
    assessmentId: string,
    questionNumber: number,
    response_data: unknown,
    observations: string
  ) =>
    request<AssessmentResponse>(
      `/api/assessments/${assessmentId}/responses/${questionNumber}`,
      {
        method: 'PUT',
        body: JSON.stringify({ response_data, observations }),
      }
    ),
};
