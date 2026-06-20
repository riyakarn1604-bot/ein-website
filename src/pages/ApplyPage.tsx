import React, { useState, useCallback } from 'react';
// Removed unused useNavigate
import {
  Building2, User, Briefcase, Upload, CheckCircle2, ArrowRight, ArrowLeft,
  Shield, FileText, AlertCircle, X, Check, ChevronDown
} from 'lucide-react';
import clsx from 'clsx';
import type { FormStep1, FormStep2, FormStep3, FormStep4 } from '../types';

// ─── Step Configs ───────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: 'Business Info', icon: Building2 },
  { id: 2, label: 'Responsible Party', icon: User },
  { id: 3, label: 'Business Details', icon: Briefcase },
  { id: 4, label: 'Documents', icon: Upload },
  { id: 5, label: 'Review', icon: CheckCircle2 },
];

// ─── Step 1 ─────────────────────────────────────────────────────────────────
const Step1: React.FC<{ data: FormStep1; onChange: (d: Partial<FormStep1>) => void }> = ({ data, onChange }) => {
  const US_STATES = ['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'];
  const COUNTRIES = ['United States','United Kingdom','Canada','Australia','Germany','France','India','China','Brazil','Mexico','Japan','Singapore','UAE','South Korea','Netherlands','Other'];

  return (
    <div className="space-y-5">
      <div>
        <label className="label">Legal Business Name *</label>
        <input type="text" className="input-field" placeholder="e.g. Mitchell Consulting LLC" value={data.legalBusinessName} onChange={e => onChange({ legalBusinessName: e.target.value })} required />
      </div>
      <div>
        <label className="label">Trade Name / DBA <span className="text-gray-400 font-normal">(optional)</span></label>
        <input type="text" className="input-field" placeholder="e.g. Mitchell Consulting" value={data.tradeName} onChange={e => onChange({ tradeName: e.target.value })} />
      </div>
      <div>
        <label className="label">Business Address *</label>
        <input type="text" className="input-field" placeholder="Street address" value={data.businessAddress} onChange={e => onChange({ businessAddress: e.target.value })} required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="label">Country *</label>
          <div className="relative">
            <select className="input-field appearance-none pr-8" value={data.country} onChange={e => onChange({ country: e.target.value })} required>
              <option value="">Select...</option>
              {COUNTRIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="label">State *</label>
          <div className="relative">
            <select className="input-field appearance-none pr-8" value={data.state} onChange={e => onChange({ state: e.target.value })} required>
              <option value="">Select...</option>
              {US_STATES.map(s => <option key={s}>{s}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
        <div>
          <label className="label">ZIP Code *</label>
          <input type="text" className="input-field" placeholder="10001" value={data.zipCode} onChange={e => onChange({ zipCode: e.target.value })} required />
        </div>
      </div>
    </div>
  );
};

// ─── Step 2 ─────────────────────────────────────────────────────────────────
const Step2: React.FC<{ data: FormStep2; onChange: (d: Partial<FormStep2>) => void }> = ({ data, onChange }) => (
  <div className="space-y-5">
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="label">Full Legal Name *</label>
        <input type="text" className="input-field" placeholder="John Michael Smith" value={data.fullName} onChange={e => onChange({ fullName: e.target.value })} required />
      </div>
      <div>
        <label className="label">Date of Birth *</label>
        <input type="date" className="input-field" value={data.dateOfBirth} onChange={e => onChange({ dateOfBirth: e.target.value })} required />
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="label">Email Address *</label>
        <input type="email" className="input-field" placeholder="john@example.com" value={data.email} onChange={e => onChange({ email: e.target.value })} required />
      </div>
      <div>
        <label className="label">Phone Number *</label>
        <input type="tel" className="input-field" placeholder="+1 (555) 000-0000" value={data.phone} onChange={e => onChange({ phone: e.target.value })} required />
      </div>
    </div>
    <div>
      <label className="label">Residential Address *</label>
      <input type="text" className="input-field" placeholder="Your home address" value={data.residentialAddress} onChange={e => onChange({ residentialAddress: e.target.value })} required />
    </div>
  </div>
);

// ─── Step 3 ─────────────────────────────────────────────────────────────────
const BUSINESS_TYPES = [
  { id: 'llc', label: 'LLC', desc: 'Limited Liability Company' },
  { id: 'corporation', label: 'Corporation', desc: 'C-Corp or S-Corp' },
  { id: 'partnership', label: 'Partnership', desc: 'General or Limited' },
  { id: 'sole_proprietorship', label: 'Sole Proprietorship', desc: 'Individual business owner' },
  { id: 'nonprofit', label: 'Nonprofit', desc: '501(c)(3) or similar' },
];

const INDUSTRIES = ['Technology','E-Commerce','Real Estate','Finance & Investments','Healthcare','Legal Services','Consulting','Import/Export','Manufacturing','Retail','Food & Beverage','Education','Media & Entertainment','Non-profit','Other'];

const Step3: React.FC<{ data: FormStep3; onChange: (d: Partial<FormStep3>) => void }> = ({ data, onChange }) => (
  <div className="space-y-6">
    <div>
      <label className="label mb-3">Business Type *</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {BUSINESS_TYPES.map(type => (
          <button
            key={type.id}
            type="button"
            onClick={() => onChange({ businessType: type.id as FormStep3['businessType'] })}
            className={clsx(
              'flex flex-col items-start p-4 rounded-2xl border-2 text-left transition-all duration-200 hover:border-brand-primary',
              data.businessType === type.id
                ? 'border-brand-primary bg-brand-primary/5 shadow-soft'
                : 'border-border bg-white'
            )}
          >
            <div className="flex items-center justify-between w-full mb-1">
              <span className="font-semibold text-brand-navy text-sm">{type.label}</span>
              <div className={clsx('w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all', data.businessType === type.id ? 'border-brand-primary bg-brand-primary' : 'border-gray-300')}>
                {data.businessType === type.id && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
            </div>
            <span className="text-gray-400 text-xs">{type.desc}</span>
          </button>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="label">Business Start Date *</label>
        <input type="date" className="input-field" value={data.businessStartDate} onChange={e => onChange({ businessStartDate: e.target.value })} required />
      </div>
      <div>
        <label className="label">Industry Type *</label>
        <div className="relative">
          <select className="input-field appearance-none pr-8" value={data.industryType} onChange={e => onChange({ industryType: e.target.value })} required>
            <option value="">Select industry...</option>
            {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>
    </div>

    <div>
      <label className="label">Business Activity Description *</label>
      <textarea rows={3} className="input-field resize-none" placeholder="Briefly describe what your business does..." value={data.businessActivity} onChange={e => onChange({ businessActivity: e.target.value })} required />
    </div>
  </div>
);

// ─── Step 4 ─────────────────────────────────────────────────────────────────
interface UploadBoxProps {
  label: string;
  required: boolean;
  hint: string;
  file: File | null;
  onUpload: (file: File) => void;
  onRemove: () => void;
}

const UploadBox: React.FC<UploadBoxProps> = ({ label, required, hint, file, onUpload, onRemove }) => {
  const [dragging, setDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onUpload(dropped);
  }, [onUpload]);

  return (
    <div>
      <label className="label">{label} {required && '*'}</label>
      {file ? (
        <div className="flex items-center justify-between p-4 rounded-2xl border-2 border-green-300 bg-green-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-semibold text-primary truncate max-w-48">{file.name}</p>
              <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB · Uploaded</p>
            </div>
          </div>
          <button type="button" onClick={onRemove} className="w-7 h-7 rounded-full bg-red-100 flex items-center justify-center text-red-500 hover:bg-red-200 transition-all">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label
          className={clsx('drop-zone flex flex-col items-center justify-center p-8 rounded-2xl cursor-pointer transition-all text-center', dragging && 'dragging')}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-3">
            <Upload className="w-6 h-6 text-brand-primary" />
          </div>
          <p className="font-semibold text-brand-navy text-sm mb-1">Drag & drop or click to upload</p>
          <p className="text-gray-400 text-xs">{hint}</p>
          <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={e => e.target.files?.[0] && onUpload(e.target.files[0])} />
        </label>
      )}
    </div>
  );
};

const Step4: React.FC<{ data: FormStep4; onChange: (d: Partial<FormStep4>) => void }> = ({ data, onChange }) => (
  <div className="space-y-5">
    <div className="bg-brand-accent/10 border border-brand-accent/30 rounded-2xl p-4 flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-brand-accent flex-shrink-0 mt-0.5" />
      <p className="text-sm text-gray-600">All documents are encrypted with AES-256. We never share your documents with third parties beyond the IRS.</p>
    </div>
    <UploadBox label="Passport" required={true} hint="PDF, JPG, PNG · Max 10MB" file={data.passport} onUpload={f => onChange({ passport: f })} onRemove={() => onChange({ passport: null })} />
    <UploadBox label="Government-Issued Photo ID" required={true} hint="Driver's license, national ID · PDF, JPG, PNG · Max 10MB" file={data.governmentId} onUpload={f => onChange({ governmentId: f })} onRemove={() => onChange({ governmentId: null })} />
    <UploadBox label="Business Registration Certificate" required={false} hint="Optional · Articles of incorporation, LLC agreement · PDF · Max 10MB" file={data.businessCertificate} onUpload={f => onChange({ businessCertificate: f })} onRemove={() => onChange({ businessCertificate: null })} />
  </div>
);

// ─── Step 5 ─────────────────────────────────────────────────────────────────
const Step5: React.FC<{ step1: FormStep1; step2: FormStep2; step3: FormStep3; step4: FormStep4; agreed: boolean; onAgree: (v: boolean) => void }> = ({
  step1, step2, step3, step4, agreed, onAgree
}) => {
  const SummaryRow = ({ label, value }: { label: string; value: string }) => (
    value ? (
      <div className="flex justify-between py-2 border-b border-border last:border-0">
        <span className="text-gray-400 text-sm">{label}</span>
        <span className="font-medium text-brand-navy text-sm text-right max-w-[60%]">{value}</span>
      </div>
    ) : null
  );

  const btLabel = BUSINESS_TYPES.find(b => b.id === step3.businessType)?.label || '';

  return (
    <div className="space-y-5">
      {/* Business Info */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h4 className="font-bold text-brand-navy text-sm mb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-brand-accent" /> Business Information
        </h4>
        <SummaryRow label="Legal Name" value={step1.legalBusinessName} />
        <SummaryRow label="Trade Name" value={step1.tradeName} />
        <SummaryRow label="Address" value={step1.businessAddress} />
        <SummaryRow label="Country" value={step1.country} />
        <SummaryRow label="State" value={step1.state} />
        <SummaryRow label="ZIP" value={step1.zipCode} />
      </div>

      {/* Responsible Party */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h4 className="font-bold text-brand-navy text-sm mb-3 flex items-center gap-2">
          <User className="w-4 h-4 text-brand-accent" /> Responsible Party
        </h4>
        <SummaryRow label="Full Name" value={step2.fullName} />
        <SummaryRow label="Email" value={step2.email} />
        <SummaryRow label="Phone" value={step2.phone} />
        <SummaryRow label="Date of Birth" value={step2.dateOfBirth} />
      </div>

      {/* Business Details */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h4 className="font-bold text-brand-navy text-sm mb-3 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-brand-accent" /> Business Details
        </h4>
        <SummaryRow label="Business Type" value={btLabel} />
        <SummaryRow label="Industry" value={step3.industryType} />
        <SummaryRow label="Start Date" value={step3.businessStartDate} />
      </div>

      {/* Documents */}
      <div className="bg-white rounded-2xl p-5 border border-border">
        <h4 className="font-bold text-brand-navy text-sm mb-3 flex items-center gap-2">
          <Upload className="w-4 h-4 text-brand-accent" /> Documents
        </h4>
        <SummaryRow label="Passport" value={step4.passport?.name || '—'} />
        <SummaryRow label="Government ID" value={step4.governmentId?.name || '—'} />
        <SummaryRow label="Business Certificate" value={step4.businessCertificate?.name || 'Not provided'} />
      </div>

      {/* Terms */}
      <label className="flex items-start gap-3 cursor-pointer">
        <button
          type="button"
          onClick={() => onAgree(!agreed)}
          className={clsx('w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all', agreed ? 'bg-brand-primary border-brand-primary' : 'border-gray-300 bg-white')}
        >
          {agreed && <Check className="w-3 h-3 text-white" />}
        </button>
        <span className="text-gray-600 text-sm leading-relaxed">
          I agree to the <a href="#" className="text-brand-accent font-medium hover:underline">Terms of Service</a> and <a href="#" className="text-brand-accent font-medium hover:underline">Privacy Policy</a>. I confirm that all information provided is accurate and I authorize EINPro to submit my application to the IRS.
        </span>
      </label>
    </div>
  );
};

// ─── Success State ───────────────────────────────────────────────────────────
const SuccessScreen: React.FC = () => (
  <div className="text-center py-12">
    <div className="w-20 h-20 rounded-3xl bg-green-100 flex items-center justify-center mx-auto mb-6">
      <CheckCircle2 className="w-10 h-10 text-green-600" />
    </div>
    <h2 className="text-2xl font-bold text-brand-navy mb-3">Application Submitted!</h2>
    <p className="text-gray-500 mb-2">Your EIN application has been received and is being processed.</p>
    <p className="text-gray-400 text-sm mb-8">Reference: <span className="font-mono font-bold text-brand-accent">APP-{Math.random().toString(36).slice(2, 8).toUpperCase()}</span></p>
    <div className="bg-white rounded-2xl p-6 border border-border text-left max-w-sm mx-auto space-y-3 mb-8">
      {['Application received and queued', 'Expert review in progress', 'Submitted to IRS', 'EIN delivered to your email'].map((step, i) => (
        <div key={step} className="flex items-center gap-3">
          <div className={clsx('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold', i === 0 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-400')}>
            {i === 0 ? <Check className="w-3.5 h-3.5" /> : i + 1}
          </div>
          <span className={clsx('text-sm', i === 0 ? 'font-medium text-brand-navy' : 'text-gray-400')}>{step}</span>
        </div>
      ))}
    </div>
    <a href="/" className="btn-primary inline-flex">Back to Home</a>
  </div>
);

// ─── Main Apply Page ─────────────────────────────────────────────────────────
const ApplyPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [step1, setStep1] = useState<FormStep1>({ legalBusinessName: '', tradeName: '', businessAddress: '', country: '', state: '', zipCode: '' });
  const [step2, setStep2] = useState<FormStep2>({ fullName: '', dateOfBirth: '', email: '', phone: '', residentialAddress: '' });
  const [step3, setStep3] = useState<FormStep3>({ businessType: '', businessStartDate: '', industryType: '', businessActivity: '' });
  const [step4, setStep4] = useState<FormStep4>({ passport: null, governmentId: null, businessCertificate: null });

  const canNext = () => {
    if (currentStep === 1) return !!(step1.legalBusinessName && step1.businessAddress && step1.country && step1.state && step1.zipCode);
    if (currentStep === 2) return !!(step2.fullName && step2.email && step2.phone && step2.dateOfBirth);
    if (currentStep === 3) return !!(step3.businessType && step3.industryType && step3.businessActivity);
    if (currentStep === 4) return !!(step4.passport && step4.governmentId);
    if (currentStep === 5) return agreed;
    return true;
  };

  const handleSubmit = () => setSubmitted(true);

  const progress = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  if (submitted) {
    return (
      <div className="min-h-screen bg-brand-bg pattern-dots flex items-center justify-center px-4 pt-24 pb-12">
        <div className="w-full max-w-lg bg-white rounded-3xl p-8 shadow-premium border border-border">
          <SuccessScreen />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg pattern-dots pt-24 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-sm font-medium mb-4">
            <Shield className="w-3.5 h-3.5" /> Secure Application
          </div>
          <h1 className="text-3xl font-bold text-brand-navy mb-2">Apply for Your EIN</h1>
          <p className="text-brand-body">Complete all steps to submit your application</p>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-6 overflow-x-auto scrollbar-hide pb-2">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            return (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                  <div className={clsx(
                    'w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300',
                    isCompleted ? 'bg-green-500 shadow-soft' : isCurrent ? 'bg-brand-accent shadow-accent-glow' : 'bg-brand-primary/20'
                  )}>
                    {isCompleted
                      ? <Check className="w-5 h-5 text-white" />
                      : <Icon className={clsx('w-5 h-5', isCurrent ? 'text-white' : 'text-brand-primary')} />
                    }
                  </div>
                  <span className={clsx('text-xs font-medium hidden sm:block', isCurrent ? 'text-brand-navy' : 'text-brand-primary/60')}>
                    {step.label}
                  </span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className="flex-1 mx-2 h-0.5 rounded-full overflow-hidden bg-brand-primary/20">
                    <div className={clsx('h-full bg-green-400 transition-all duration-500', currentStep > step.id ? 'w-full' : 'w-0')} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="h-1.5 bg-brand-primary/20 rounded-full mb-8 overflow-hidden">
          <div className="progress-bar h-full" style={{ width: `${progress}%` }} />
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-premium border border-border">
          <div className="flex items-center gap-3 mb-6">
            {(() => { const Icon = STEPS[currentStep - 1].icon; return <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center"><Icon className="w-5 h-5 text-brand-primary" /></div>; })()}
            <div>
              <p className="text-gray-400 text-xs font-medium">Step {currentStep} of {STEPS.length}</p>
              <h2 className="font-bold text-brand-navy text-lg">{STEPS[currentStep - 1].label}</h2>
            </div>
          </div>

          {currentStep === 1 && <Step1 data={step1} onChange={d => setStep1(p => ({ ...p, ...d }))} />}
          {currentStep === 2 && <Step2 data={step2} onChange={d => setStep2(p => ({ ...p, ...d }))} />}
          {currentStep === 3 && <Step3 data={step3} onChange={d => setStep3(p => ({ ...p, ...d }))} />}
          {currentStep === 4 && <Step4 data={step4} onChange={d => setStep4(p => ({ ...p, ...d }))} />}
          {currentStep === 5 && <Step5 step1={step1} step2={step2} step3={step3} step4={step4} agreed={agreed} onAgree={setAgreed} />}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={() => setCurrentStep(s => s - 1)}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl border-2 border-border text-brand-navy font-semibold text-sm hover:border-brand-primary hover:text-brand-primary transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            )}
            {currentStep < STEPS.length ? (
              <button
                type="button"
                disabled={!canNext()}
                onClick={() => setCurrentStep(s => s + 1)}
                className={clsx('flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-semibold text-sm transition-all duration-200', canNext() ? 'btn-primary' : 'bg-gray-200 text-gray-400 cursor-not-allowed')}
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!agreed}
                onClick={handleSubmit}
                className={clsx('flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-base transition-all duration-200', agreed ? 'bg-green-500 text-white hover:bg-green-600 shadow-soft hover:scale-105 active:scale-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed')}
              >
                <FileText className="w-5 h-5" /> Submit Application
              </button>
            )}
          </div>
        </div>

        {/* Security note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-brand-navy/50 text-xs">
          <Shield className="w-3.5 h-3.5" />
          <span>256-bit SSL encryption · GDPR compliant · IRS certified process</span>
        </div>
      </div>
    </div>
  );
};

export default ApplyPage;
