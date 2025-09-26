import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Copy, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ConversionResult {
  binary: string;
  decimal: string;
  hexadecimal: string;
  octal: string;
}

const NumberConverter = () => {
  const [inputValue, setInputValue] = useState('42');
  const [inputType, setInputType] = useState<'binary' | 'decimal' | 'hexadecimal' | 'octal'>('decimal');
  const [results, setResults] = useState<ConversionResult>({
    binary: '',
    decimal: '',
    hexadecimal: '',
    octal: ''
  });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const convertNumber = (value: string, fromType: string) => {
    if (!value || value.trim() === '') {
      setResults({ binary: '', decimal: '', hexadecimal: '', octal: '' });
      return;
    }

    try {
      let decimalValue: number;

      // Convert input to decimal first
      switch (fromType) {
        case 'binary':
          if (!/^[01]+$/.test(value)) throw new Error('Invalid binary');
          decimalValue = parseInt(value, 2);
          break;
        case 'decimal':
          if (!/^\d+$/.test(value)) throw new Error('Invalid decimal');
          decimalValue = parseInt(value, 10);
          break;
        case 'hexadecimal':
          if (!/^[0-9A-Fa-f]+$/.test(value)) throw new Error('Invalid hexadecimal');
          decimalValue = parseInt(value, 16);
          break;
        case 'octal':
          if (!/^[0-7]+$/.test(value)) throw new Error('Invalid octal');
          decimalValue = parseInt(value, 8);
          break;
        default:
          throw new Error('Invalid input type');
      }

      if (isNaN(decimalValue) || decimalValue < 0) {
        throw new Error('Invalid number');
      }

      // Convert to all number systems
      setResults({
        binary: decimalValue.toString(2),
        decimal: decimalValue.toString(10),
        hexadecimal: decimalValue.toString(16).toUpperCase(),
        octal: decimalValue.toString(8)
      });
    } catch (error) {
      setResults({ binary: 'Invalid', decimal: 'Invalid', hexadecimal: 'Invalid', octal: 'Invalid' });
    }
  };

  useEffect(() => {
    convertNumber(inputValue, inputType);
  }, [inputValue, inputType]);

  const copyToClipboard = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      toast({
        title: 'Copied!',
        description: `${field} value copied to clipboard`,
      });
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      toast({
        title: 'Copy failed',
        description: 'Unable to copy to clipboard',
        variant: 'destructive',
      });
    }
  };

  const getInputPlaceholder = () => {
    switch (inputType) {
      case 'binary': return 'Enter binary (e.g., 101010)';
      case 'decimal': return 'Enter decimal (e.g., 42)';
      case 'hexadecimal': return 'Enter hex (e.g., 2A)';
      case 'octal': return 'Enter octal (e.g., 52)';
      default: return '';
    }
  };

  const ConversionCard = ({ 
    title, 
    value, 
    field, 
    description 
  }: { 
    title: string; 
    value: string; 
    field: string; 
    description: string; 
  }) => (
    <div className="converter-card group">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="copy-button"
          onClick={() => copyToClipboard(value, field)}
          disabled={value === 'Invalid' || value === ''}
        >
          {copiedField === field ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
      <div className="number-input bg-secondary/50 border-none text-lg font-mono">
        {value || '0'}
      </div>
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Input Section */}
      <Card className="converter-card">
        <div className="space-y-4">
          <div>
            <Label htmlFor="input-type" className="text-base font-medium text-foreground">
              Input Type
            </Label>
            <select
              id="input-type"
              className="number-input mt-2"
              value={inputType}
              onChange={(e) => setInputType(e.target.value as any)}
            >
              <option value="decimal">Decimal (Base 10)</option>
              <option value="binary">Binary (Base 2)</option>
              <option value="hexadecimal">Hexadecimal (Base 16)</option>
              <option value="octal">Octal (Base 8)</option>
            </select>
          </div>
          
          <div>
            <Label htmlFor="number-input" className="text-base font-medium text-foreground">
              Enter Number
            </Label>
            <Input
              id="number-input"
              className="number-input mt-2 text-lg"
              placeholder={getInputPlaceholder()}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value.trim())}
            />
          </div>
        </div>
      </Card>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ConversionCard
          title="Binary"
          value={results.binary}
          field="Binary"
          description="Base 2 (0, 1)"
        />
        <ConversionCard
          title="Decimal"
          value={results.decimal}
          field="Decimal"
          description="Base 10 (0-9)"
        />
        <ConversionCard
          title="Hexadecimal"
          value={results.hexadecimal}
          field="Hexadecimal"
          description="Base 16 (0-9, A-F)"
        />
        <ConversionCard
          title="Octal"
          value={results.octal}
          field="Octal"
          description="Base 8 (0-7)"
        />
      </div>
    </div>
  );
};

export default NumberConverter;