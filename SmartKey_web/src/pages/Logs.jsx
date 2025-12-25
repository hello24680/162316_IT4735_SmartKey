import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import logService from '../services/logService';
import LogTable from '../components/logs/LogTable';
import Card from '../components/ui/Card';

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await logService.getLogs();
      console.log('Logs received:', data); // ← DEBUG
      console.log('Logs count:', data?.length); // ← DEBUG
      setLogs(data);
    } catch (error) {
      console.error('Error fetching logs:', error); // ← DEBUG
      toast.error(error.response?.data?.message || 'Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div>
      <Card title="Access Logs">
        <LogTable logs={logs} onRefresh={fetchLogs} loading={loading} />
      </Card>
    </div>
  );
};

export default Logs;
