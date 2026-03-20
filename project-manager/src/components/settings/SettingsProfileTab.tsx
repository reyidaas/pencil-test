import { useState } from 'react'
import { Upload, Trash2 } from 'lucide-react'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Textarea } from '#/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'

export function SettingsProfileTab() {
  const [firstName, setFirstName] = useState('Alex')
  const [lastName, setLastName] = useState('Morgan')
  const [email, setEmail] = useState('alex@projecthub.io')
  const [role, setRole] = useState('project-manager')
  const [bio, setBio] = useState(
    'Product manager focused on team delivery and process optimization.',
  )

  return (
    <div className="flex gap-12">
      <div className="w-60 shrink-0 flex flex-col gap-1">
        <p className="text-base font-semibold leading-[1.5] text-foreground">
          Profile
        </p>
        <p className="text-[13px] leading-[1.5] text-muted-foreground">
          Your personal information and public profile.
        </p>
      </div>

      <div className="flex flex-col gap-5 flex-1">
        <div className="flex items-center gap-4">
          <Avatar className="w-16 h-16 text-xl">
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Upload className="w-4 h-4" />
              Upload
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Trash2 className="w-4 h-4" />
              Remove
            </Button>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col gap-1.5 flex-1">
            <Label htmlFor="firstName">First Name</Label>
            <Input
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <Label htmlFor="lastName">Last Name</Label>
            <Input
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="role">Role</Label>
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger id="role" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="project-manager">Project Manager</SelectItem>
              <SelectItem value="developer">Developer</SelectItem>
              <SelectItem value="designer">Designer</SelectItem>
              <SelectItem value="qa-engineer">QA Engineer</SelectItem>
              <SelectItem value="product-owner">Product Owner</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
          />
        </div>

        <div className="flex justify-end">
          <Button>Save Changes</Button>
        </div>
      </div>
    </div>
  )
}
