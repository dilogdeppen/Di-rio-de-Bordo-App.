'use client'

import React, { useState, useCallback } from 'react'
import {
  Shield,
  Settings,
  Navigation,
  Clock,
  ArrowRight,
  CheckCircle2,
  LogOut,
  Maximize,
  AlertTriangle,
  Loader2,
  Sparkles,
  FileText,
} from 'lucide-react'

/**
 * CONFIGURAÇÕES DE API E GOOGLE SHEETS
 * Armazene chaves sensíveis em variáveis de ambiente
 */
const WEB_APP_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || ''
const SPREADSHEET_URL = process.env.NEXT_PUBLIC_SPREADSHEET_URL || ''
const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ''

interface FormData {
  placa: string
  modelo: string
  nomeMotorista: string
  unidade: string
  kmInicial: string
  destino: string
  dataSaida: string
  kmFinal: string
  localRetorno: string
  codAbastecimento: string
}

const initialFormData: FormData = {
  placa: '',
  modelo: '',
  nomeMotorista: '',
  unidade: '',
  kmInicial: '',
  destino: '',
  dataSaida: '',
  kmFinal: '',
  localRetorno: '',
  codAbastecimento: '',
}

const DiarioDeBordoApp: React.FC = () => {
  const [view, setView] = useState<'menu' | 'motorista'>('menu')
  const [stage, setStage] = useState<1 | 2>(1)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [aiReport, setAiReport] = useState('')
  const [isGeneratingAi, setIsGeneratingAi] = useState(false)
  const [formData, setFormData] = useState<FormData>(initialFormData)

  /**
   * Simula leitura de QR Code - Em produção, integre biblioteca de QR Code
   */
  const handleScanQRCode = useCallback(async () => {
    setLoading(true)
    try {
      // Simulação de leitura
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setFormData((prev) => ({
        ...prev,
        placa: 'BEI-1D45',
        modelo: 'Renault Duster 4x4',
      }))
      await speakStatus(
        'Viatura identificada. Placa Bravo Eco India, Um Delta Quatro Cinco.',
      )
    } catch (err) {
      console.error('Erro ao scanear QR:', err)
      setError('Erro ao scanear código QR')
    } finally {
      setLoading(false)
    }
  }, [])

  /**
   * TTS - Text to Speech usando Web Speech API (fallback local)
   */
  const speakStatus = useCallback(async (text: string) => {
    try {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'pt-BR'
        utterance.rate = 0.95
        window.speechSynthesis.cancel()
        window.speechSynthesis.speak(utterance)
      }
    } catch (err) {
      console.error('Erro TTS:', err)
    }
  }, [])

  /**
   * Gera relatório operacional com Gemini API
   */
  const generateOperationalReport = useCallback(async () => {
    if (!GEMINI_API_KEY) {
      setError('Chave Gemini API não configurada')
      return
    }

    setIsGeneratingAi(true)
    const prompt = `Gere um pequeno relatório operacional formal em português para o DEPPEN Paraná com base nestes dados:
    Motorista: ${formData.nomeMotorista}
    Viatura: ${formData.modelo} (${formData.placa})
    Destino: ${formData.destino}
    KM Total: ${parseFloat(formData.kmFinal) - parseFloat(formData.kmInicial)}km
    Use um tom militar/policial profissional e mantenha a resposta breve (máximo 200 palavras).`

    let retries = 0
    const maxRetries = 3

    const callGemini = async () => {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                maxOutputTokens: 250,
                temperature: 0.7,
              },
            }),
          },
        )

        if (!response.ok) {
          throw new Error(`API Error: ${response.statusText}`)
        }

        const data = await response.json()
        const report =
          data.candidates?.[0]?.content?.parts?.[0]?.text ||
          'Erro ao gerar relatório.'
        setAiReport(report)
        setIsGeneratingAi(false)
      } catch (err) {
        console.error('Erro Gemini:', err)
        if (retries < maxRetries) {
          retries++
          const delay = Math.pow(2, retries) * 1000
          setTimeout(callGemini, delay)
        } else {
          setError('Erro ao gerar relatório com IA. Tente novamente.')
          setIsGeneratingAi(false)
        }
      }
    }

    callGemini()
  }, [formData, GEMINI_API_KEY])

  /**
   * Valida e inicia trajeto
   */
  const handleStartTrip = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()

      if (!formData.kmInicial || !formData.destino || !formData.nomeMotorista) {
        setError('Campos obrigatórios ausentes.')
        return
      }

      if (isNaN(parseFloat(formData.kmInicial))) {
        setError('KM Inicial deve ser um número válido.')
        return
      }

      setFormData((prev) => ({
        ...prev,
        dataSaida: new Date().toLocaleString('pt-BR'),
      }))
      setStage(2)
      setError('')
      speakStatus('Trajeto iniciado. Boa missão, operacional.')
    },
    [formData, speakStatus],
  )

  /**
   * Valida e encerra trajeto
   */
  const handleEndTrip = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()

      if (!formData.kmFinal) {
        setError('KM Final é obrigatório.')
        return
      }

      const kmInicial = parseFloat(formData.kmInicial)
      const kmFinal = parseFloat(formData.kmFinal)

      if (isNaN(kmInicial) || isNaN(kmFinal)) {
        setError('KM deve ser números válidos.')
        return
      }

      if (kmFinal <= kmInicial) {
        setError('KM Final deve ser superior ao inicial.')
        return
      }

      if (!WEB_APP_URL) {
        setError('URL do Google Script não configurada.')
        return
      }

      setSubmitting(true)
      setError('')

      try {
        const params = new URLSearchParams()
        Object.entries(formData).forEach(([key, value]) => {
          params.append(key, String(value))
        })

        const response = await fetch(WEB_APP_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        })

        if (!response.ok && response.status !== 0) {
          console.warn('Google Script response:', response.status)
        }

        setSuccess(true)
        await speakStatus('Dados enviados com sucesso para a base da DILOG.')
      } catch (err) {
        console.error('Erro no envio:', err)
        setError(
          'Falha na comunicação. Verifique a conexão e a URL do script.',
        )
      } finally {
        setSubmitting(false)
      }
    },
    [formData, speakStatus],
  )

  /**
   * Reseta formulário
   */
  const resetForm = useCallback(() => {
    setStage(1)
    setView('menu')
    setSuccess(false)
    setAiReport('')
    setFormData(initialFormData)
    setError('')
  }, [])

  /**
   * Componente Header
   */
  const Header = () => (
    <header className="bg-[#002B5B] text-white p-4 shadow-lg border-b-4 border-[#FFD700]">
      <div className="flex items-center gap-4 max-w-2xl mx-auto">
        <div className="bg-white p-1 rounded-sm shadow-inner">
          <Shield size={40} className="text-[#002B5B]" />
        </div>
        <div>
          <h1 className="text-[10px] font-bold leading-tight uppercase opacity-90">
            Secretaria de Segurança Pública - PR
          </h1>
          <h2 className="text-xl font-black tracking-widest text-[#FFD700]">
            SESP | PPPR
          </h2>
          <p className="text-[10px] uppercase font-bold text-white/80 flex items-center gap-1">
            DEPPEN - Diário de Bordo VTR <Sparkles size={10} className="text-[#FFD700]" />
          </p>
        </div>
      </div>
    </header>
  )

  /**
   * Tela de Sucesso
   */
  if (success) {
    return (
      <div className="min-h-screen bg-[#F3F4F6] flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-center space-y-6 max-w-lg border-t-8 border-green-600">
          <div className="flex justify-center">
            <CheckCircle2 size={60} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-[#002B5B]">
            VIAGEM ENCERRADA
          </h2>
          <p className="text-sm text-gray-500 font-bold uppercase">
            Os dados foram sincronizados com a planilha de controle.
          </p>

          <div className="bg-gray-50 p-4 rounded-xl text-left space-y-3">
            <h4 className="text-xs font-black text-gray-400 uppercase flex items-center gap-2">
              <Sparkles size={14} className="text-blue-500" /> Relatório
              Operacional Inteligente
            </h4>
            {isGeneratingAi ? (
              <div className="flex items-center gap-2 text-sm text-blue-600 animate-pulse">
                <Loader2 className="animate-spin" size={16} /> Analisando missão
                com IA...
              </div>
            ) : aiReport ? (
              <p className="text-sm text-gray-700 italic border-l-2 border-blue-200 pl-3 leading-relaxed">
                {aiReport}
              </p>
            ) : (
              <button
                onClick={generateOperationalReport}
                className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold p-3 rounded-lg border border-blue-200 flex items-center justify-center gap-2 transition-all"
              >
                <FileText size={16} /> ✨ GERAR RESUMO DA MISSÃO
              </button>
            )}
          </div>

          <button
            onClick={resetForm}
            className="w-full bg-[#002B5B] text-white p-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#003d7a] transition-colors"
          >
            VOLTAR AO INÍCIO
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] font-sans pb-20">
      <Header />
      <main className="max-w-2xl mx-auto p-4 md:p-6">
        {view === 'menu' && (
          <div className="space-y-6 pt-10">
            <div className="text-center">
              <h3 className="text-2xl font-black text-[#002B5B] uppercase tracking-tighter italic">
                Logística DILOG
              </h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
                Painel de Controle de Frota
              </p>
            </div>

            <div className="grid gap-4">
              <button
                onClick={() => setView('motorista')}
                className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-md border-l-8 border-[#002B5B] transition-all active:scale-95 group hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-full text-[#002B5B] group-hover:bg-[#002B5B] group-hover:text-white transition-all">
                    <Navigation size={28} />
                  </div>
                  <div className="text-left font-bold uppercase">
                    <span className="block text-lg">Módulo Motorista</span>
                    <span className="text-[10px] text-gray-400">
                      Fluxo de Trajeto e VTR
                    </span>
                  </div>
                </div>
                <ArrowRight className="text-gray-300" />
              </button>

              <button
                onClick={() =>
                  SPREADSHEET_URL && window.open(SPREADSHEET_URL, '_blank')
                }
                disabled={!SPREADSHEET_URL}
                className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-md border-l-8 border-gray-400 transition-all active:scale-95 group hover:shadow-lg disabled:opacity-50"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-50 rounded-full text-gray-500 group-hover:bg-gray-500 group-hover:text-white transition-all">
                    <Settings size={28} />
                  </div>
                  <div className="text-left font-bold uppercase">
                    <span className="block text-lg">Módulo ADM</span>
                    <span className="text-[10px] text-gray-400">
                      Auditoria e Planilha de Controle
                    </span>
                  </div>
                </div>
                <ArrowRight className="text-gray-300" />
              </button>
            </div>
          </div>
        )}

        {view === 'motorista' && (
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            <div className="bg-[#002B5B] p-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white font-black text-xs uppercase tracking-widest">
                  Sistema Ativo
                </span>
              </div>
              <button
                onClick={() => setView('menu')}
                className="text-white/50 hover:text-white transition-colors"
              >
                <LogOut size={20} />
              </button>
            </div>

            <form className="p-6 md:p-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div
                className={`space-y-4 ${stage === 2 ? 'opacity-40 pointer-events-none grayscale' : ''}`}
              >
                <button
                  type="button"
                  onClick={handleScanQRCode}
                  disabled={loading}
                  className="w-full bg-[#F8FAFC] p-4 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center gap-3 font-black text-[#002B5B] text-xs hover:bg-blue-50 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                  ) : (
                    <Maximize size={20} />
                  )}
                  {loading ? 'SCANEANDO...' : 'SCANEAR VTR ✨'}
                </button>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-black text-gray-400 uppercase block mb-1">
                      Identificação VTR
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={formData.placa}
                      className="w-full p-3 bg-gray-50 border rounded-xl font-mono font-black text-[#002B5B]"
                      placeholder="AGUARDANDO..."
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black text-gray-400 uppercase block mb-1">
                      Modelo
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={formData.modelo}
                      className="w-full p-3 bg-gray-50 border rounded-xl text-xs font-bold"
                      placeholder="AGUARDANDO..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    className="w-full p-3 border rounded-xl text-sm"
                    placeholder="Nome Completo do Condutor"
                    value={formData.nomeMotorista}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nomeMotorista: e.target.value,
                      })
                    }
                  />
                  <input
                    type="text"
                    className="w-full p-3 border rounded-xl text-sm"
                    placeholder="Unidade de Lotação"
                    value={formData.unidade}
                    onChange={(e) =>
                      setFormData({ ...formData, unidade: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-[#002B5B] uppercase block">
                      KM Inicial
                    </label>
                    <input
                      type="number"
                      className="w-full p-4 border-2 border-[#002B5B] rounded-2xl text-2xl font-black text-[#002B5B]"
                      placeholder="0"
                      value={formData.kmInicial}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          kmInicial: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black text-gray-400 uppercase block">
                      Destino Principal
                    </label>
                    <input
                      type="text"
                      className="w-full p-3 border rounded-xl text-sm"
                      placeholder="Destino"
                      value={formData.destino}
                      onChange={(e) =>
                        setFormData({ ...formData, destino: e.target.value })
                      }
                    />
                  </div>
                </div>

                {stage === 1 && (
                  <button
                    type="button"
                    onClick={handleStartTrip}
                    className="w-full bg-[#002B5B] text-white p-5 rounded-2xl font-black uppercase flex items-center justify-center gap-3 hover:shadow-lg hover:bg-[#003d7a] active:scale-95 transition-all"
                  >
                    <Navigation size={22} /> ✨ REGISTRAR SAÍDA
                  </button>
                )}
              </div>

              {stage === 2 && (
                <div className="pt-6 border-t-4 border-[#002B5B] border-double space-y-6 animate-in slide-in-from-top-4 duration-500">
                  <div className="bg-blue-50 p-4 rounded-2xl flex items-center justify-between border border-blue-100">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-[#002B5B] rounded-lg text-white">
                        <Clock size={18} />
                      </div>
                      <p className="text-xs font-bold text-gray-700">
                        Saída: {formData.dataSaida}
                      </p>
                    </div>
                    <p className="text-xs font-black text-[#002B5B]">
                      KM: {formData.kmInicial}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-red-600 uppercase block">
                        KM de Retorno
                      </label>
                      <input
                        type="number"
                        className="w-full p-4 border-2 border-red-200 rounded-2xl text-2xl font-black text-red-700 focus:border-red-600 outline-none"
                        placeholder="0"
                        value={formData.kmFinal}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            kmFinal: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-gray-400 uppercase block">
                        Local de Retorno
                      </label>
                      <input
                        type="text"
                        className="w-full p-4 border border-gray-200 rounded-2xl text-sm font-bold"
                        placeholder="Local"
                        value={formData.localRetorno}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            localRetorno: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 animate-pulse">
                      <AlertTriangle size={14} /> {error}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleEndTrip}
                    disabled={submitting}
                    className="w-full bg-green-600 text-white p-5 rounded-2xl font-black uppercase flex items-center justify-center gap-3 hover:bg-green-700 transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-green-200"
                  >
                    {submitting ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <CheckCircle2 size={22} />
                    )}
                    ✨ ENCERRAR E ENVIAR DADOS
                  </button>
                </div>
              )}
            </form>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-sm border-t border-gray-100 flex justify-center">
        <p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em] flex items-center gap-2">
          <Shield size={12} /> DEPPEN PR | INTELIGÊNCIA LOGÍSTICA
        </p>
      </div>
    </div>
  )
}

export default DiarioDeBordoApp
