import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Loader2, CheckCircle2 } from 'lucide-react'
import { supabase, generateReferenceNumber } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import toast from 'react-hot-toast'

const STEPS = ['Service', 'Details', 'Date & Horaire', 'Confirmation']
const FORMAT_OPTIONS = ['A5 (148x210mm)', 'A4 (210x297mm)', 'A3 (297x420mm)', 'A2 (420x594mm)', 'A1 (594x841mm)', 'DL (99x210mm)', 'C5 (162x229mm)', 'Personnalise']
const TIME_SLOTS = ['9h-12h', '14h-17h']

export default function NewRequestPage() {
  const { serviceId } = useParams()
  const { user, profile } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [services, setServices] = useState([])
  const [selectedService, setSelectedService] = useState(null)
  const [formData, setFormData] = useState({
    quantity: 1, dimensions: '', customDimensions: '', supportType: 'Papier',
    paperType: 'couche', digitalFormat: 'PDF', urgency: 'Standard', notes: '',
    preferredDate: '', preferredTimeSlot: '', companyName: profile?.company_name || '',
  })

  useEffect(() => {
    async function fetchServices() {
      const { data } = await supabase.from('services').select('*').eq('is_active', true).order('category').order('name')
      setServices(data || [])
      if (serviceId) {
        const svc = data?.find(s => s.id === serviceId)
        if (svc) { setSelectedService(svc); setStep(1) }
      }
      setLoading(false)
    }
    fetchServices()
  }, [serviceId])

  const updateForm = (field, value) => setFormData(prev => ({ ...prev, [field]: value }))
  const canProceed = () => {
    switch (step) {
      case 0: return !!selectedService
      case 1: return formData.quantity > 0 && formData.dimensions
      case 2: return !!formData.preferredDate && !!formData.preferredTimeSlot
      case 3: return true
      default: return false
    }
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const { error } = await supabase.from('requests').insert({
        user_id: user.id, service_id: selectedService.id, quantity: Number(formData.quantity),
        dimensions: formData.dimensions === 'Personnalise' ? formData.customDimensions : formData.dimensions,
        support_type: formData.supportType,
        paper_type: formData.supportType === 'Papier' ? formData.paperType : '',
        digital_format: formData.supportType === 'Digital' ? formData.digitalFormat : '',
        urgency: formData.urgency, notes: formData.notes,
        preferred_date: formData.preferredDate, preferred_time_slot: formData.preferredTimeSlot,
        company_name: formData.companyName, status: 'pending', reference_number: generateReferenceNumber(),
      })
      if (error) throw error
      toast.success('Demande soumise avec succes !')
      navigate('/dashboard/history')
    } catch (err) { toast.error('Erreur lors de la soumission') }
    finally { setSubmitting(false) }
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <Link to="/dashboard" className="text-sm text-text-muted hover:text-text flex items-center gap-1 mb-3">
            <ArrowLeft className="w-4 h-4" /> Retour
          </Link>
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>Nouvelle demande</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-2 flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                i < step ? 'bg-accent-ink text-accent' : i === step ? 'bg-accent-ink text-accent' : 'bg-bg-alt text-text-muted'
              }`}>
                {i < step ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i <= step ? 'text-text' : 'text-gray-300'}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-accent-ink' : 'bg-border'}`} />}
            </div>
          ))}
        </div>

        <div className="border border-border rounded-2xl p-6 md:p-8">
          {step === 0 && (
            <div>
              <h2 className="text-lg mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Choisissez un service</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service) => (
                  <button key={service.id} onClick={() => setSelectedService(service)}
                    className={`text-left p-4 rounded-xl border transition-all ${
                      selectedService?.id === service.id ? 'border-accent-ink bg-bg-alt' : 'border-border hover:border-gray-300'
                    }`}>
                    <div className="text-xs text-text-muted uppercase tracking-wider mb-1">{service.category}</div>
                    <div className="font-medium text-sm">{service.name}</div>
                    <div className="text-xs text-text-muted mt-1">{service.price_display}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <h2 className="text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Details du projet</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Quantite</label>
                <input type="number" min="1" value={formData.quantity} onChange={(e) => updateForm('quantity', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dimensions / Format</label>
                <select value={formData.dimensions} onChange={(e) => updateForm('dimensions', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm">
                  <option value="">Selectionnez un format</option>
                  {FORMAT_OPTIONS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              {formData.dimensions === 'Personnalise' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Dimensions personnalisees</label>
                  <input type="text" value={formData.customDimensions} onChange={(e) => updateForm('customDimensions', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" placeholder="ex: 250x180mm" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type de support</label>
                <div className="flex gap-3">
                  {['Papier', 'Digital'].map(type => (
                    <button key={type} onClick={() => updateForm('supportType', type)}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                        formData.supportType === type ? 'border-accent-ink bg-accent-ink text-accent' : 'border-border text-text-muted hover:border-gray-300'
                      }`}>{type}</button>
                  ))}
                </div>
              </div>
              {formData.supportType === 'Papier' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type de papier</label>
                  <select value={formData.paperType} onChange={(e) => updateForm('paperType', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm">
                    <option value="couche">Couche</option>
                    <option value="offset">Offset</option>
                    <option value="carton">Carton</option>
                  </select>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Format numerique</label>
                  <select value={formData.digitalFormat} onChange={(e) => updateForm('digitalFormat', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm">
                    <option value="PDF">PDF</option>
                    <option value="JPEG">JPEG</option>
                    <option value="PSD">PSD Source</option>
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgence</label>
                <div className="flex gap-3">
                  {['Standard', 'Urgent', 'Tres urgent'].map(level => (
                    <button key={level} onClick={() => updateForm('urgency', level)}
                      className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                        formData.urgency === level
                          ? level === 'Tres urgent' ? 'border-red-500 bg-red-50 text-red-700' : level === 'Urgent' ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-accent-ink bg-accent-ink text-accent'
                          : 'border-border text-text-muted hover:border-gray-300'
                      }`}>{level}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes supplementaires</label>
                <textarea value={formData.notes} onChange={(e) => updateForm('notes', e.target.value)} rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm resize-none" placeholder="Instructions speciales..." />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h2 className="text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Date & Horaire souhaites</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date de livraison souhaitee</label>
                <input type="date" value={formData.preferredDate} onChange={(e) => updateForm('preferredDate', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Creneau horaire</label>
                <div className="flex gap-3">
                  {TIME_SLOTS.map(slot => (
                    <button key={slot} onClick={() => updateForm('preferredTimeSlot', slot)}
                      className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all ${
                        formData.preferredTimeSlot === slot ? 'border-accent-ink bg-accent-ink text-accent' : 'border-border text-text-muted hover:border-gray-300'
                      }`}>{slot}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-lg mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Confirmer votre demande</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise (optionnel)</label>
                <input type="text" value={formData.companyName} onChange={(e) => updateForm('companyName', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" placeholder="Nom de votre societe" />
              </div>
              <div className="bg-bg-alt rounded-xl p-5 space-y-3">
                <h3 className="font-medium text-sm mb-3">Resume</h3>
                {[
                  ['Service', selectedService?.name],
                  ['Quantite', formData.quantity],
                  ['Format', formData.dimensions === 'Personnalise' ? formData.customDimensions : formData.dimensions],
                  ['Support', formData.supportType === 'Papier' ? `Papier ${formData.paperType}` : `Digital (${formData.digitalFormat})`],
                  ['Urgence', formData.urgency],
                  ['Date', formData.preferredDate && `${new Date(formData.preferredDate).toLocaleDateString('fr-FR')} (${formData.preferredTimeSlot})`],
                ].map(([label, value], i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-text-muted">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
                {formData.notes && (
                  <div className="pt-2 border-t border-border">
                    <span className="text-text-muted text-sm">Notes:</span>
                    <p className="text-sm mt-1">{formData.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Nav buttons */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-text-muted hover:text-text disabled:opacity-30 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Precedent
          </button>
          {step < 3 ? (
            <button onClick={() => setStep(step + 1)} disabled={!canProceed()}
              className="flex items-center gap-2 bg-accent-ink text-accent px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-accent-ink/80 transition-colors">
              Suivant <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button onClick={handleSubmit} disabled={submitting}
              className="flex items-center gap-2 bg-accent-ink text-accent px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-accent-ink/80 transition-colors">
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <><CheckCircle2 className="w-4 h-4" /> Soumettre</>}
            </button>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
