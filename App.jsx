import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function App(){
  const [agents, setAgents] = useState([]);
  const [properties, setProperties] = useState([]);

  useEffect(()=> {
    axios.get('/api/agents').then(r=> setAgents(r.data)).catch(()=>{});
    axios.get('/api/properties').then(r=> setProperties(r.data)).catch(()=>{});
  },[]);

  const totalCommissions = agents.reduce((s,a)=> s + (a.totalCommission||0), 0);

  return (
    <div className="container">
      <h1 className="text-3xl font-bold mb-6">🏠 RealtyLedger Prototype</h1>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card">
          <h2 className="text-xl font-semibold">Agents</h2>
          <table className="w-full mt-3">
            <thead className="text-left text-sm text-gray-600">
              <tr><th>Name</th><th>Split</th><th>Commission</th></tr>
            </thead>
            <tbody>
              {agents.map(a => (
                <tr key={a.id} className="border-t">
                  <td className="py-2">{a.name}</td>
                  <td>{Math.round(a.split*100)}%</td>
                  <td>${Math.round(a.totalCommission).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold">Summary</h2>
          <div className="mt-3">
            <p>Total Agents: <strong>{agents.length}</strong></p>
            <p>Total Commissions: <strong>${Math.round(totalCommissions).toLocaleString()}</strong></p>
            <p>Total Properties: <strong>{properties.length}</strong></p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold">Properties</h2>
        <table className="w-full mt-3">
          <thead className="text-left text-sm text-gray-600">
            <tr><th>Address</th><th>MLS</th><th>Sale Price</th><th>Status</th><th>Agent</th></tr>
          </thead>
          <tbody>
            {properties.map(p => (
              <tr key={p.id} className="border-t">
                <td className="py-2">{p.address}</td>
                <td>{p.mlsId||'-'}</td>
                <td>{p.salePrice ? `$${p.salePrice.toLocaleString()}` : '-'}</td>
                <td>{p.status}</td>
                <td>{p.agent ? p.agent.name : '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
