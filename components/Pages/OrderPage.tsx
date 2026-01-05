import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Check, ChevronDown } from 'lucide-react';

interface OrderPageProps {
  onNavigateToHome: () => void;
}

const services = [
  "Landing Page Premium",
  "Página de Vendas",
  "E-commerce",
  "Site Institucional",
  "Rebranding Digital",
  "Outro"
];

export const OrderPage: React.FC<OrderPageProps> = ({ onNavigateToHome }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: services[0],
    description: '',
    deadline: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `
*NOVO PEDIDO - ÁREA DO CLIENTE*
---------------------------
👤 *Nome:* ${formData.name}
🏢 *Empresa:* ${formData.company}
🚀 *Serviço:* ${formData.service}
📅 *Prazo estimado:* ${formData.deadline || "Não informado"}

📝 *Detalhes do Projeto:*
${formData.description}
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5553991257648?text=${encodedMessage}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-6 relative z-10">
      
      {/* Background Glows specific to this page */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
            <button onClick={onNavigateToHome} className="inline-flex items-center gap-2 mb-8 hover:opacity-80 transition-opacity cursor-pointer bg-transparent border-none">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <span className="text-black font-bold font-display text-xl">A</span>
                </div>
                <span className="text-white font-display font-bold text-xl tracking-tight">AXIUM</span>
            </button>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Inicie seu Projeto</h1>
            <p className="text-slate-400">Preencha os detalhes abaixo para agilizar o atendimento.</p>
        </div>

        {/* Form Card */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-white to-accent"></div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Seu Nome</label>
                        <input 
                            required
                            type="text" 
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Ex: João Silva"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Nome da Empresa</label>
                        <input 
                            type="text" 
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Ex: Minha StartUp"
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Tipo de Serviço</label>
                    <div className="relative">
                        <select 
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all cursor-pointer"
                        >
                            {services.map(s => <option key={s} value={s} className="bg-slate-900">{s}</option>)}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Detalhes do Projeto</label>
                    <textarea 
                        required
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Descreva seu objetivo, referências que gosta e o que espera deste projeto..."
                        className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all resize-none"
                    ></textarea>
                </div>

                <div className="space-y-2">
                     <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Prazo Desejado (Opcional)</label>
                     <input 
                            type="text" 
                            name="deadline"
                            value={formData.deadline}
                            onChange={handleChange}
                            placeholder="Ex: 15 dias, Urgente, Próximo mês..."
                            className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/5 transition-all"
                        />
                </div>

                <div className="pt-4">
                    <Button type="submit" variant="primary" className="w-full py-4 text-base">
                        Solicitar Pedido via WhatsApp
                    </Button>
                    <p className="text-center text-slate-500 text-xs mt-4">
                        Ao clicar, você será redirecionado para o WhatsApp com os detalhes preenchidos.
                    </p>
                </div>

            </form>
        </div>
      </div>
    </div>
  );
};