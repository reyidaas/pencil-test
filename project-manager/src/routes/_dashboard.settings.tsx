import { createFileRoute } from '@tanstack/react-router'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '#/components/ui/tabs'
import { SettingsHeader } from '#/components/settings/SettingsHeader'
import { SettingsProfileTab } from '#/components/settings/SettingsProfileTab'

export const Route = createFileRoute('/_dashboard/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  return (
    <div className="flex flex-col gap-7 p-10">
      <SettingsHeader />
      <hr className="border-border" />
      <Tabs defaultValue="profile">
        <TabsList className="bg-transparent p-0 gap-1 border-0 h-auto">
          <TabsTrigger
            value="profile"
            className="rounded-md px-3 py-1.5 text-sm data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground bg-transparent shadow-none"
          >
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="notifications"
            className="rounded-md px-3 py-1.5 text-sm data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground bg-transparent shadow-none"
          >
            Notifications
          </TabsTrigger>
          <TabsTrigger
            value="appearance"
            className="rounded-md px-3 py-1.5 text-sm data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground bg-transparent shadow-none"
          >
            Appearance
          </TabsTrigger>
          <TabsTrigger
            value="account"
            className="rounded-md px-3 py-1.5 text-sm data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=inactive]:text-muted-foreground data-[state=inactive]:hover:text-foreground bg-transparent shadow-none"
          >
            Account
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-7">
          <SettingsProfileTab />
        </TabsContent>
        <TabsContent value="notifications" className="mt-7">
          <p className="text-sm text-muted-foreground">
            Notification preferences coming soon.
          </p>
        </TabsContent>
        <TabsContent value="appearance" className="mt-7">
          <p className="text-sm text-muted-foreground">
            Appearance settings coming soon.
          </p>
        </TabsContent>
        <TabsContent value="account" className="mt-7">
          <p className="text-sm text-muted-foreground">
            Account settings coming soon.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  )
}
