import { Router } from 'express';
import { db } from './db.js';
import { assessments, assessment_responses } from '../shared/schema.js';
import { eq, and } from 'drizzle-orm';

const router = Router();

router.post('/assessments', async (req, res) => {
  try {
    const { student_name, school_unit, teacher_name, assessment_date, assessment_type } = req.body;
    const [newAssessment] = await db.insert(assessments).values({
      student_name,
      school_unit,
      teacher_name,
      assessment_date,
      assessment_type: assessment_type || 'initial',
    }).returning();
    res.json(newAssessment);
  } catch (err) {
    console.error('Error creating assessment:', err);
    res.status(500).json({ error: 'Failed to create assessment' });
  }
});

router.get('/assessments', async (req, res) => {
  try {
    const all = await db.select().from(assessments);
    res.json(all);
  } catch (err) {
    console.error('Error fetching assessments:', err);
    res.status(500).json({ error: 'Failed to fetch assessments' });
  }
});

router.get('/assessments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [assessment] = await db.select().from(assessments).where(eq(assessments.id, id));
    if (!assessment) return res.status(404).json({ error: 'Assessment not found' });
    res.json(assessment);
  } catch (err) {
    console.error('Error fetching assessment:', err);
    res.status(500).json({ error: 'Failed to fetch assessment' });
  }
});

router.get('/assessments/:id/responses', async (req, res) => {
  try {
    const { id } = req.params;
    const responses = await db.select().from(assessment_responses).where(eq(assessment_responses.assessment_id, id));
    res.json(responses);
  } catch (err) {
    console.error('Error fetching responses:', err);
    res.status(500).json({ error: 'Failed to fetch responses' });
  }
});

router.put('/assessments/:id/responses/:questionNumber', async (req, res) => {
  try {
    const { id, questionNumber } = req.params;
    const { response_data, observations } = req.body;
    const qNum = parseInt(questionNumber, 10);

    const existing = await db.select().from(assessment_responses).where(
      and(
        eq(assessment_responses.assessment_id, id),
        eq(assessment_responses.question_number, qNum)
      )
    );

    let result;
    if (existing.length > 0) {
      [result] = await db.update(assessment_responses)
        .set({ response_data, observations, updated_at: new Date() })
        .where(and(
          eq(assessment_responses.assessment_id, id),
          eq(assessment_responses.question_number, qNum)
        ))
        .returning();
    } else {
      [result] = await db.insert(assessment_responses).values({
        assessment_id: id,
        question_number: qNum,
        response_data,
        observations,
      }).returning();
    }

    res.json(result);
  } catch (err) {
    console.error('Error saving response:', err);
    res.status(500).json({ error: 'Failed to save response' });
  }
});

export default router;
