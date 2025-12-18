import React, { useState, useEffect } from 'react';
import { DollarSign, TrendingUp, Clock } from 'lucide-react';

export default function ROICalculator() {
  const [employees, setEmployees] = useState(1);
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyCost, setHourlyCost] = useState(75);
  
  const automationEfficiency = 0.70; // 70%
  const weeksPerYear = 52;
  
  // Calculate results
  const hoursPerYear = employees * hoursPerWeek * weeksPerYear;
  const hoursReclaimed = hoursPerYear * automationEfficiency;
  const annualCost = hoursPerYear * hourlyCost;
  const annualSavings = annualCost * automationEfficiency;
  const monthlySavings = annualSavings / 12;
  
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2b2b2b 100%)',
      padding: '40px 20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
        gap: '24px',
        alignItems: 'start'
      }}>
        {/* Left Panel - Inputs */}
        <div style={{
          background: 'rgba(43, 43, 43, 0.8)',
          borderRadius: '16px',
          border: '1px solid rgba(139, 149, 86, 0.2)',
          padding: '32px',
          backdropFilter: 'blur(10px)'
        }}>
          <h2 style={{
            color: '#ffffff',
            fontSize: '28px',
            fontWeight: '600',
            marginBottom: '32px',
            marginTop: '0'
          }}>
            Your Current State
          </h2>
          
          {/* Employees Slider */}
          <div style={{ marginBottom: '40px' }}>
            <label style={{
              display: 'block',
              color: '#e2e8f0',
              fontSize: '14px',
              marginBottom: '16px',
              fontWeight: '400'
            }}>
              Number of Employees Performing Manual Tasks
            </label>
            <input
              type="range"
              min="1"
              max="50"
              value={employees}
              onChange={(e) => setEmployees(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                background: 'linear-gradient(to right, #8B9556 0%, #8B9556 ' + (employees / 50 * 100) + '%, #3a3a3a ' + (employees / 50 * 100) + '%, #3a3a3a 100%)',
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer'
              }}
            />
            <div style={{
              textAlign: 'right',
              color: '#A8B86C',
              fontSize: '32px',
              fontWeight: '700',
              marginTop: '12px'
            }}>
              {employees}
            </div>
          </div>
          
          {/* Hours Per Week Slider */}
          <div style={{ marginBottom: '40px' }}>
            <label style={{
              display: 'block',
              color: '#e2e8f0',
              fontSize: '14px',
              marginBottom: '16px',
              fontWeight: '400'
            }}>
              Hours Per Week on Repetitive Tasks (per employee)
            </label>
            <input
              type="range"
              min="1"
              max="40"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                background: 'linear-gradient(to right, #8B9556 0%, #8B9556 ' + (hoursPerWeek / 40 * 100) + '%, #3a3a3a ' + (hoursPerWeek / 40 * 100) + '%, #3a3a3a 100%)',
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer'
              }}
            />
            <div style={{
              textAlign: 'right',
              color: '#A8B86C',
              fontSize: '32px',
              fontWeight: '700',
              marginTop: '12px'
            }}>
              {hoursPerWeek} hrs
            </div>
          </div>
          
          {/* Hourly Cost Slider */}
          <div>
            <label style={{
              display: 'block',
              color: '#e2e8f0',
              fontSize: '14px',
              marginBottom: '16px',
              fontWeight: '400'
            }}>
              Average Hourly Cost (salary + overhead)
            </label>
            <input
              type="range"
              min="25"
              max="200"
              step="5"
              value={hourlyCost}
              onChange={(e) => setHourlyCost(parseInt(e.target.value))}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                background: 'linear-gradient(to right, #8B9556 0%, #8B9556 ' + ((hourlyCost - 25) / 175 * 100) + '%, #3a3a3a ' + ((hourlyCost - 25) / 175 * 100) + '%, #3a3a3a 100%)',
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer'
              }}
            />
            <div style={{
              textAlign: 'right',
              color: '#A8B86C',
              fontSize: '32px',
              fontWeight: '700',
              marginTop: '12px'
            }}>
              ${hourlyCost}/hr
            </div>
          </div>
        </div>
        
        {/* Right Panel - Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Annual Savings */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(139, 149, 86, 0.25) 0%, rgba(139, 149, 86, 0.08) 100%)',
            borderRadius: '16px',
            border: '1px solid rgba(139, 149, 86, 0.4)',
            padding: '32px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
              <div style={{
                background: '#8B9556',
                borderRadius: '12px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <DollarSign size={28} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  color: '#e2e8f0',
                  fontSize: '14px',
                  marginBottom: '8px',
                  fontWeight: '400'
                }}>
                  Projected Annual Savings
                </div>
                <div style={{
                  color: '#ffffff',
                  fontSize: '42px',
                  fontWeight: '700',
                  lineHeight: '1',
                  marginBottom: '8px'
                }}>
                  ${annualSavings.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </div>
                <div style={{
                  color: '#94a3b8',
                  fontSize: '13px',
                  fontWeight: '400'
                }}>
                  Based on {(automationEfficiency * 100)}% automation efficiency for repetitive tasks
                </div>
              </div>
            </div>
          </div>
          
          {/* Monthly Savings */}
          <div style={{
            background: 'rgba(43, 43, 43, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(139, 149, 86, 0.2)',
            padding: '32px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <TrendingUp size={20} color="#A8B86C" strokeWidth={2} />
              <div style={{
                color: '#e2e8f0',
                fontSize: '14px',
                fontWeight: '400'
              }}>
                Monthly Savings
              </div>
            </div>
            <div style={{
              color: '#ffffff',
              fontSize: '36px',
              fontWeight: '700',
              lineHeight: '1'
            }}>
              ${monthlySavings.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </div>
          </div>
          
          {/* Hours Reclaimed */}
          <div style={{
            background: 'rgba(43, 43, 43, 0.8)',
            borderRadius: '16px',
            border: '1px solid rgba(139, 149, 86, 0.2)',
            padding: '32px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Clock size={20} color="#A8B86C" strokeWidth={2} />
              <div style={{
                color: '#e2e8f0',
                fontSize: '14px',
                fontWeight: '400'
              }}>
                Hours Reclaimed Annually
              </div>
            </div>
            <div style={{
              color: '#ffffff',
              fontSize: '36px',
              fontWeight: '700',
              lineHeight: '1'
            }}>
              {Math.round(hoursReclaimed).toLocaleString()} hrs
            </div>
          </div>
          
          {/* Conservative Estimate Note */}
          <div style={{
            background: 'rgba(43, 43, 43, 0.6)',
            borderRadius: '12px',
            border: '1px solid rgba(139, 149, 86, 0.15)',
            padding: '20px',
            backdropFilter: 'blur(10px)'
          }}>
            <div style={{
              color: '#e2e8f0',
              fontSize: '13px',
              lineHeight: '1.6'
            }}>
              <strong style={{ color: '#ffffff' }}>Conservative estimate:</strong> These projections assume standard automation efficiency. Many of our clients see even greater returns when AI is applied to high-value decision-making processes.
            </div>
          </div>
        </div>
      </div>
      
      <style>
        {`
          input[type="range"]::-webkit-slider-thumb {
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #8B9556;
            cursor: pointer;
            border: 3px solid #2b2b2b;
            box-shadow: 0 2px 8px rgba(139, 149, 86, 0.4);
          }
          
          input[type="range"]::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #8B9556;
            cursor: pointer;
            border: 3px solid #2b2b2b;
            box-shadow: 0 2px 8px rgba(139, 149, 86, 0.4);
          }
          
          input[type="range"]:hover::-webkit-slider-thumb {
            background: #A8B86C;
            box-shadow: 0 2px 12px rgba(139, 149, 86, 0.6);
          }
          
          input[type="range"]:hover::-moz-range-thumb {
            background: #A8B86C;
            box-shadow: 0 2px 12px rgba(139, 149, 86, 0.6);
          }
        `}
      </style>
    </div>
  );
}
