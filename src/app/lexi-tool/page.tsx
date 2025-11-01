'use client'

import { useState } from 'react'
import TextInput from '@/components/text/TextInput'
import TextDisplay from '@/components/text/TextDisplay'
import ControlPanel from '@/components/controls/ControlPanel'
import { useTextStore } from '@/store/textStore'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'

export default function Home() {
  const { text } = useTextStore()
  const [activeTab, setActiveTab] = useState<'input' | 'display'>('input')

  return (
    <div className="min-h-screen transition-colors duration-300 bg-background text-foreground">
      
      <main className="container mx-auto px-4 py-4 md:py-8 max-w-7xl">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {/* Control Panel - Responsive positioning */}
          <div className="xl:col-span-1 order-2 xl:order-1">
            <div className="sticky top-4">
              <ControlPanel />
            </div>
          </div>
          
          {/* Main Content Area */}
          <div className="xl:col-span-3 order-1 xl:order-2">
            <Card className="shadow-lg">
              <CardContent className="p-0">
                <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'input' | 'display')} className="w-full">
                  <div className="border-b border-border bg-muted/50 px-4 md:px-6">
                    <TabsList className="grid w-full max-w-md grid-cols-2 bg-transparent h-auto p-0">
                      <TabsTrigger 
                        value="input" 
                        className="data-[state=active]:bg-background data-[state=active]:shadow-sm py-3 px-4 md:px-6"
                      >
                        <span className="hidden sm:inline">Text Input</span>
                        <span className="sm:hidden">Input</span>
                      </TabsTrigger>
                      <TabsTrigger 
                        value="display" 
                        className="data-[state=active]:bg-background data-[state=active]:shadow-sm py-3 px-4 md:px-6"
                        disabled={!text}
                      >
                        <span className="hidden sm:inline">Enhanced Reading</span>
                        <span className="sm:hidden">Reading</span>
                      </TabsTrigger>
                    </TabsList>
                  </div>
                  
                  <div className="p-4 md:p-6">
                    <TabsContent value="input" className="mt-0">
                      <TextInput onTextProcessed={() => setActiveTab('display')} />
                    </TabsContent>
                    
                    <TabsContent value="display" className="mt-0">
                      <TextDisplay />
                    </TabsContent>
                  </div>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
