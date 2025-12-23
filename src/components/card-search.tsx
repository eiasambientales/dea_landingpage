
'use client';

import { useEffect, useState, useMemo } from 'react';
import { Command, CommandEmpty, CommandGroup, CommandItem, CommandList } from '@/components/ui/command';
import { getAllCardsFromAllBoards, TrelloCard } from '@/services/trello';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { searchLocation } from '@/services/nominatim';

interface CardSearchProps {
  onCardSelect: (card: TrelloCard | null) => void;
  selectedCard: TrelloCard | null;
}

export default function CardSearch({ onCardSelect, selectedCard }: CardSearchProps) {
  const [allCards, setAllCards] = useState<TrelloCard[]>([]);
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    async function fetchAllCards() {
      try {
        const fetchedCards = await getAllCardsFromAllBoards();
        setAllCards(fetchedCards);
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Error al cargar las tarjetas',
          description: error instanceof Error ? error.message : 'Ocurrió un error desconocido.',
        });
      } finally {
        setIsLoading(false);
      }
    }

    fetchAllCards();
  }, [toast]);

  useEffect(() => {
    if (selectedCard) {
      setQuery(selectedCard.name);
    } else {
      setQuery('');
    }
  }, [selectedCard]);

  const filteredCards = useMemo(() => {
    if (!query) return allCards;

    const exactMatch = allCards.find(card => card.name.toLowerCase() === query.toLowerCase());
    if (exactMatch && selectedCard?.name === exactMatch.name) return [];

    return allCards.filter(card => 
      card.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [query, allCards, selectedCard]);

  const handleSelect = (card: TrelloCard) => {
    onCardSelect(card);
    setQuery(card.name);
    setIsOpen(false);
  };
  
  const handleInputChange = async (inputValue: string) => {
      setQuery(inputValue);
      
      const exactMatch = allCards.find(c => c.name.toLowerCase() === inputValue.toLowerCase());
      if (exactMatch) {
        if (selectedCard?.id !== exactMatch.id) {
          onCardSelect(exactMatch);
        }
        setIsOpen(false);
      } else {
        onCardSelect(null);
        setIsOpen(true);
      }
  }

  const handleFocus = () => {
    setIsOpen(true);
  };
  
  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Textarea
          value={query}
          onFocus={handleFocus}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder={isLoading ? 'Cargando tarjetas...' : 'Buscar una tarjeta...'}
          className="w-full bg-primary-foreground text-foreground"
          disabled={isLoading}
        />
      </PopoverTrigger>
      <PopoverContent className="p-0 w-[--radix-popover-trigger-width]" onOpenAutoFocus={(e) => e.preventDefault()}>
          <Command>
            <CommandList>
              {filteredCards.length === 0 && query.length > 0 && (
                <CommandEmpty>No se encontraron resultados.</CommandEmpty>
              )}
              <CommandGroup>
                {filteredCards.map((card) => (
                  <CommandItem
                    key={card.id}
                    value={card.name}
                    onSelect={() => handleSelect(card)}
                    className="cursor-pointer"
                  >
                    {card.name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
      </PopoverContent>
    </Popover>
  );
}
