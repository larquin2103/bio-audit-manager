import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Mail, Users, TrendingUp, CheckCircle, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

interface Lead {
  id: number;
  email: string;
  name: string | null;
  source: string;
  lastEmailSentAt: Date | null;
  lastEmailTemplate: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export default function LeadsDashboard() {
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  // Obtener estadísticas generales
  const { data: overviewData, isLoading: overviewLoading } = trpc.leadStats.getOverview.useQuery();

  // Obtener lista de leads
  const { data: leadsData, isLoading: leadsLoading } = trpc.leadStats.getList.useQuery({
    source: selectedSource,
    limit: 10,
    offset: (currentPage - 1) * 10,
  });

  // Obtener estadísticas por origen
  const { data: sourceStatsData } = trpc.leadStats.getBySource.useQuery();

  const overview = overviewData?.data;
  const leadsList = leadsData?.data;
  const sourceStats = sourceStatsData?.data || [];

  // Filtrar leads por término de búsqueda
  const filteredLeads = leadsList?.leads.filter((lead) =>
    lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (lead.name && lead.name.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  const getSequenceStatus = (template: string | null) => {
    if (!template) return 'Pendiente';
    if (template === 'email-1') return 'Email 1';
    if (template === 'email-2') return 'Email 2';
    if (template === 'email-3') return 'Email 3';
    if (template === 'email-4') return 'Email 4';
    if (template === 'email-5') return 'Completada';
    return 'Desconocido';
  };

  const getSourceColor = (source: string) => {
    const colors: Record<string, string> = {
      website: '#1e40af',
      instagram: '#ec4899',
      facebook: '#3b82f6',
      email: '#10b981',
      referral: '#f59e0b',
    };
    return colors[source] || '#6b7280';
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Dashboard de Leads</h1>
          <p className="text-secondary-foreground">Monitorea el desempeño de tus campañas de captura</p>
        </div>

        {/* Estadísticas Generales */}
        {overviewLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="p-6 animate-pulse bg-secondary/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="p-6 border-l-4 border-accent">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary-foreground mb-1">Total de Leads</p>
                  <p className="text-3xl font-bold text-primary">{overview?.totalLeads || 0}</p>
                </div>
                <Users className="h-8 w-8 text-accent opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary-foreground mb-1">Tasa de Apertura</p>
                  <p className="text-3xl font-bold text-primary">{overview?.emailOpenRate || 0}%</p>
                </div>
                <Mail className="h-8 w-8 text-blue-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary-foreground mb-1">Tasa de Conversión</p>
                  <p className="text-3xl font-bold text-primary">{overview?.conversionRate || 0}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-green-500 opacity-50" />
              </div>
            </Card>

            <Card className="p-6 border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-secondary-foreground mb-1">Últimos 7 Días</p>
                  <p className="text-3xl font-bold text-primary">{overview?.recentLeads || 0}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-purple-500 opacity-50" />
              </div>
            </Card>
          </div>
        )}

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Gráfico de Leads por Origen */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Leads por Origen</h3>
            {overview?.leadsBySource && Object.keys(overview.leadsBySource).length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={Object.entries(overview.leadsBySource).map(([name, value]) => ({
                      name,
                      value,
                    }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {Object.keys(overview.leadsBySource).map((source, index) => (
                      <Cell key={`cell-${index}`} fill={getSourceColor(source)} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-secondary-foreground py-8">Sin datos disponibles</p>
            )}
          </Card>

          {/* Gráfico de Rendimiento por Origen */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Rendimiento por Origen</h3>
            {sourceStats.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sourceStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="source" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="emailRate" fill="#3b82f6" name="Tasa de Email %" />
                  <Bar dataKey="completionRate" fill="#10b981" name="Tasa de Completación %" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-secondary-foreground py-8">Sin datos disponibles</p>
            )}
          </Card>
        </div>

        {/* Lista de Leads */}
        <Card className="p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-primary mb-4">Lista de Leads</h3>

            {/* Filtros */}
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 h-5 w-5 text-secondary-foreground" />
                <Input
                  type="text"
                  placeholder="Buscar por email o nombre..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="pl-10"
                />
              </div>

              <select
                value={selectedSource}
                onChange={(e) => {
                  setSelectedSource(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2 border border-border rounded-lg bg-background text-primary"
              >
                <option value="all">Todos los orígenes</option>
                <option value="website">Website</option>
                <option value="instagram">Instagram</option>
                <option value="facebook">Facebook</option>
                <option value="email">Email</option>
                <option value="referral">Referidos</option>
              </select>
            </div>
          </div>

          {/* Tabla de Leads */}
          {leadsLoading ? (
            <div className="text-center py-8">
              <p className="text-secondary-foreground">Cargando leads...</p>
            </div>
          ) : filteredLeads.length > 0 ? (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-semibold text-primary">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-primary">Nombre</th>
                      <th className="text-left py-3 px-4 font-semibold text-primary">Origen</th>
                      <th className="text-left py-3 px-4 font-semibold text-primary">Estado</th>
                      <th className="text-left py-3 px-4 font-semibold text-primary">Capturado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="border-b border-border hover:bg-secondary/50">
                        <td className="py-3 px-4 text-secondary-foreground">{lead.email}</td>
                        <td className="py-3 px-4 text-secondary-foreground">
                          {lead.name || '-'}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-medium text-white"
                            style={{ backgroundColor: getSourceColor(lead.source) }}
                          >
                            {lead.source}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-secondary-foreground">
                          {getSequenceStatus(lead.lastEmailTemplate)}
                        </td>
                        <td className="py-3 px-4 text-secondary-foreground text-xs">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Paginación */}
              {leadsList && leadsList.totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <p className="text-sm text-secondary-foreground">
                    Página {currentPage} de {leadsList.totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setCurrentPage(Math.min(leadsList.totalPages, currentPage + 1))
                      }
                      disabled={currentPage === leadsList.totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-secondary-foreground">No hay leads disponibles</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
