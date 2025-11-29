import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your portal preferences and configurations</p>
      </div>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Notification Settings</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Client Inactivity Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Get notified when clients haven't logged in for 3+ days
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Task Completion Alerts</Label>
              <p className="text-sm text-muted-foreground">Receive updates when clients complete tasks</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Weekly Summary Reports</Label>
              <p className="text-sm text-muted-foreground">Get weekly email summaries of client progress</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Automation Settings</h2>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="inactivity-days">Days Before Inactivity Alert</Label>
            <Input id="inactivity-days" type="number" defaultValue="3" className="max-w-xs" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reminder-frequency">Reminder Email Frequency</Label>
            <select
              id="reminder-frequency"
              className="flex h-10 w-full max-w-xs rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option>Every 2 days</option>
              <option>Every 3 days</option>
              <option>Every 5 days</option>
              <option>Weekly</option>
            </select>
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-send Progress Reports</Label>
              <p className="text-sm text-muted-foreground">Automatically send clients their progress updates</p>
            </div>
            <Switch />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-4 text-foreground">Specialist Management</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Active Specialists</p>
              <p className="text-sm text-muted-foreground">4 team members</p>
            </div>
            <Button variant="outline">Manage Team</Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">Client Assignment Rules</p>
              <p className="text-sm text-muted-foreground">Configure automatic client distribution</p>
            </div>
            <Button variant="outline">Configure</Button>
          </div>
        </div>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="outline">Cancel</Button>
        <Button>Save Changes</Button>
      </div>
    </div>
  );
}
