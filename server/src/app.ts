import express, { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { Database } from 'sql.js';
import { processQuestion } from './modules/analytics/analytics.service.js';

export function createApp(db: Database) {
  const app = express();
  app.use(express.json({ limit:'32kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ success:true, data:{ status:'ok', database:'connected' } });
  });
  app.get('/api/examples', (_req, res) => {
    res.json({success:true,data:[
      'Show monthly onboarding applications by customer segment',
      'Which branches have the highest rejection rate?',
      'Compare retail and SME onboarding volumes',
      'Show the top five customers by transaction value'
    ]});
  });
  app.post('/api/chat', (req, res) => {
    const parsed = z.object({
      question:z.string().trim().min(1,'Please enter a question before sending.').max(500)
    }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success:false,
        error:{ code:'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Please enter a valid question.' }
      });
      return;
    }
    try {
      res.json(processQuestion(db, parsed.data.question));
    } catch {
      res.status(500).json({
        success:false,
        error:{ code:'INTERNAL_ERROR', message:'The analytics request could not be completed. Please try again.' }
      });
    }
  });
  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof SyntaxError) {
      res.status(400).json({success:false,error:{code:'VALIDATION_ERROR',message:'The request body must contain valid JSON.'}});
      return;
    }
    res.status(500).json({success:false,error:{code:'INTERNAL_ERROR',message:'The request could not be completed.'}});
  });
  return app;
}
