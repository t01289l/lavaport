const cors = [{ key: 'Access-Control-Allow-Origin', value: '*' }];
export default {
  async rewrites() { return ['SSL', 'NonSSL', 'All'].map(t => ({ source: `/${t}`, destination: `/api/list/${t.toLowerCase()}` })); },
  async headers() { return ['/api/:p*', '/SSL', '/NonSSL', '/All'].map(source => ({ source, headers: cors })); },
};
