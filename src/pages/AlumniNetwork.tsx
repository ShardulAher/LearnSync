import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, MessageCircle, Briefcase, Users, GraduationCap, MapPin, Building, Calendar, Send, User } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from '@/hooks/use-toast';

const mockAlumni = [
{
  id: 1,
  name: 'Dr. Rajesh Kumar',
  graduationYear: '2010',
  department: 'Computer Engineering',
  currentRole: 'Senior Software Engineer',
  company: 'Google',
  location: 'Bangalore, India',
  specialization: 'Machine Learning, Cloud Computing',
  experience: '13 years',
  linkedIn: 'linkedin.com/in/rajeshkumar',
  email: 'rajesh.kumar@google.com',
  bio: 'Passionate about AI/ML and mentoring young engineers. Open to discussing career opportunities in tech.',
  skills: ['Python', 'TensorFlow', 'AWS', 'Leadership'],
  achievements: ['Google Cloud Certified', 'Tech Lead for 50+ projects', 'Published 10+ research papers'],
  mentoring: true,
  availability: 'Weekends'
},
{
  id: 2,
  name: 'Priya Sharma',
  graduationYear: '2015',
  department: 'Information Technology',
  currentRole: 'Product Manager',
  company: 'Microsoft',
  location: 'Pune , India',
  specialization: 'Product Strategy, User Experience',
  experience: '8 years',
  linkedIn: 'linkedin.com/in/priyasharma',
  email: 'priya.sharma@microsoft.com',
  bio: 'Product strategist with experience in enterprise software. Happy to help with PM career transitions.',
  skills: ['Product Strategy', 'Agile', 'SQL', 'Analytics'],
  achievements: ['Led product team of 20+', 'Shipped 5 major products', 'MBA from Wharton'],
  mentoring: true,
  availability: 'Evenings'
},
{
  id: 3,
  name: 'Amit Patel',
  graduationYear: '2012',
  department: 'Mechanical Engineering',
  currentRole: 'Engineering Manager',
  company: 'Tesla',
  location: 'California, USA',
  specialization: 'Automotive Engineering, Manufacturing',
  experience: '11 years',
  linkedIn: 'linkedin.com/in/amitpatel',
  email: 'amit.patel@tesla.com',
  bio: 'Leading manufacturing innovations at Tesla. Interested in sustainable engineering solutions.',
  skills: ['Manufacturing', 'AutoCAD', 'Lean Six Sigma', 'Team Leadership'],
  achievements: ['Led Model 3 production line', 'Cost reduction of 30%', 'Green Belt Certified'],
  mentoring: true,
  availability: 'Flexible'
},
{
  id: 4,
  name: 'Sneha Joshi',
  graduationYear: '2018',
  department: 'Electronics & Telecommunication',
  currentRole: 'IoT Solutions Architect',
  company: 'Amazon',
  location: 'Hyderabad, India',
  specialization: 'IoT, Embedded Systems',
  experience: '5 years',
  linkedIn: 'linkedin.com/in/snehajoshi',
  email: 'sneha.joshi@amazon.com',
  bio: 'Building next-gen IoT solutions. Always excited to discuss emerging technologies with students.',
  skills: ['IoT', 'Arduino', 'Raspberry Pi', 'AWS IoT'],
  achievements: ['AWS Certified Solutions Architect', '15+ IoT projects deployed', 'Patent holder'],
  mentoring: true,
  availability: 'Weekdays'
}];


const jobOpenings = [
{
  id: 1,
  title: 'Software Development Intern',
  company: 'Google',
  location: 'Bangalore',
  type: 'Internship',
  duration: '3 months',
  postedBy: 'Dr. Rajesh Kumar',
  description: 'Looking for passionate CS students for summer internship in our cloud team.',
  requirements: ['Strong programming skills', 'Data structures knowledge', 'Problem-solving abilities'],
  applicationDeadline: '2024-03-15'
},
{
  id: 2,
  title: 'Product Management Trainee',
  company: 'Microsoft',
  location: 'Pune',
  type: 'Full-time',
  duration: 'Permanent',
  postedBy: 'Priya Sharma',
  description: 'Entry-level position for recent graduates interested in product management career.',
  requirements: ['Analytical thinking', 'Communication skills', 'Interest in tech products'],
  applicationDeadline: '2024-02-28'
},
{
  id: 3,
  title: 'Manufacturing Engineer',
  company: 'Tesla',
  location: 'California',
  type: 'Full-time',
  duration: 'Permanent',
  postedBy: 'Amit Patel',
  description: 'Join our manufacturing team to revolutionize automotive production.',
  requirements: ['Mechanical Engineering degree', 'CAD skills', 'Manufacturing knowledge'],
  applicationDeadline: '2024-04-01'
}];


export default function AlumniNetwork() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState<any>(null);
  const [messageContent, setMessageContent] = useState('');
  const [messageSubject, setMessageSubject] = useState('');

  const departments = [
  'All Departments',
  'Computer Engineering',
  'Information Technology',
  'Mechanical Engineering',
  'Electronics & Telecommunication',
  'Civil Engineering',
  'Electrical Engineering'];


  const graduationYears = [
  'All Years',
  ...Array.from({ length: 15 }, (_, i) => (2024 - i).toString())];


  const filteredAlumni = mockAlumni.filter((alumni) => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alumni.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alumni.currentRole.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDepartment = selectedDepartment === 'All Departments' || alumni.department === selectedDepartment;
    const matchesYear = selectedYear === 'All Years' || alumni.graduationYear === selectedYear;

    return matchesSearch && matchesDepartment && matchesYear;
  });

  const handleSendMessage = () => {
    if (!messageSubject || !messageContent) {
      toast({
        title: "Error",
        description: "Please fill in both subject and message",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Message Sent!",
      description: `Your message has been sent to ${selectedAlumni?.name}`
    });

    setShowMessageDialog(false);
    setMessageSubject('');
    setMessageContent('');
    setSelectedAlumni(null);
  };

  const openMessageDialog = (alumni: any) => {
    setSelectedAlumni(alumni);
    setShowMessageDialog(true);
  };

  return (
    <div className="min-h-screen bg-gray-50" data-id="obhm3n2bw" data-path="src/pages/AlumniNetwork.tsx">
      <Navigation data-id="da9jwfzam" data-path="src/pages/AlumniNetwork.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="ulb61sxyo" data-path="src/pages/AlumniNetwork.tsx">
        {/* Header */}
        <div className="mb-8" data-id="x32t489nn" data-path="src/pages/AlumniNetwork.tsx">
          <h1 className="text-3xl font-bold text-gray-900" data-id="c5irm690r" data-path="src/pages/AlumniNetwork.tsx">Alumni Network</h1>
          <p className="text-gray-600 mt-1" data-id="9iipo40ew" data-path="src/pages/AlumniNetwork.tsx">Connect with alumni for mentorship, career guidance, and opportunities</p>
        </div>

        <Tabs defaultValue="alumni" className="space-y-6" data-id="0zhy3qn2h" data-path="src/pages/AlumniNetwork.tsx">
          <TabsList className="grid w-full grid-cols-2 max-w-md" data-id="7kj699hdq" data-path="src/pages/AlumniNetwork.tsx">
            <TabsTrigger value="alumni" data-id="areep4on2" data-path="src/pages/AlumniNetwork.tsx">Alumni Directory</TabsTrigger>
            <TabsTrigger value="opportunities" data-id="zhe2tjb5q" data-path="src/pages/AlumniNetwork.tsx">Job Opportunities</TabsTrigger>
          </TabsList>
          
          {/* Alumni Directory Tab */}
          <TabsContent value="alumni" data-id="cb9h40211" data-path="src/pages/AlumniNetwork.tsx">
            {/* Filters */}
            <Card className="mb-8" data-id="ot3p3fena" data-path="src/pages/AlumniNetwork.tsx">
              <CardContent className="p-6" data-id="kfr6ytk6q" data-path="src/pages/AlumniNetwork.tsx">
                <div className="flex flex-col md:flex-row gap-4" data-id="ynv67j442" data-path="src/pages/AlumniNetwork.tsx">
                  <div className="flex-1 relative" data-id="i4px2w6n0" data-path="src/pages/AlumniNetwork.tsx">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" data-id="akkdqdfow" data-path="src/pages/AlumniNetwork.tsx" />
                    <Input
                      placeholder="Search alumni by name, company, or role..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10" data-id="scy6jwdlg" data-path="src/pages/AlumniNetwork.tsx" />

                  </div>
                  
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment} data-id="79dbl976w" data-path="src/pages/AlumniNetwork.tsx">
                    <SelectTrigger className="w-full md:w-56" data-id="vhvvgmwam" data-path="src/pages/AlumniNetwork.tsx">
                      <SelectValue data-id="gkol3wfqi" data-path="src/pages/AlumniNetwork.tsx" />
                    </SelectTrigger>
                    <SelectContent data-id="bzollpvy0" data-path="src/pages/AlumniNetwork.tsx">
                      {departments.map((dept) =>
                      <SelectItem key={dept} value={dept} data-id="5czz48it5" data-path="src/pages/AlumniNetwork.tsx">{dept}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedYear} onValueChange={setSelectedYear} data-id="36iiguu19" data-path="src/pages/AlumniNetwork.tsx">
                    <SelectTrigger className="w-full md:w-40" data-id="wnnpgnrtn" data-path="src/pages/AlumniNetwork.tsx">
                      <SelectValue data-id="4kp3wztw1" data-path="src/pages/AlumniNetwork.tsx" />
                    </SelectTrigger>
                    <SelectContent data-id="cw6ufngzz" data-path="src/pages/AlumniNetwork.tsx">
                      {graduationYears.map((year) =>
                      <SelectItem key={year} value={year} data-id="erpnmtdig" data-path="src/pages/AlumniNetwork.tsx">{year}</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Alumni Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" data-id="uhm700gar" data-path="src/pages/AlumniNetwork.tsx">
              {filteredAlumni.map((alumni) =>
              <Card key={alumni.id} className="hover:shadow-lg transition-all" data-id="9t4byfwpx" data-path="src/pages/AlumniNetwork.tsx">
                  <CardContent className="p-6" data-id="0o7kb47le" data-path="src/pages/AlumniNetwork.tsx">
                    <div className="text-center mb-6" data-id="27e5b8wqd" data-path="src/pages/AlumniNetwork.tsx">
                      <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4" data-id="nxiy1k9tu" data-path="src/pages/AlumniNetwork.tsx">
                        <User className="w-10 h-10 text-gray-500" data-id="cllc0xwds" data-path="src/pages/AlumniNetwork.tsx" />
                      </div>
                      <h3 className="font-bold text-lg" data-id="sikq0pg1o" data-path="src/pages/AlumniNetwork.tsx">{alumni.name}</h3>
                      <p className="text-purple-600 font-medium" data-id="zj80kaccd" data-path="src/pages/AlumniNetwork.tsx">{alumni.currentRole}</p>
                      <p className="text-gray-600" data-id="fnize62j4" data-path="src/pages/AlumniNetwork.tsx">{alumni.company}</p>
                    </div>
                    
                    <div className="space-y-3 mb-6" data-id="ra2fdoczz" data-path="src/pages/AlumniNetwork.tsx">
                      <div className="flex items-center gap-2 text-sm" data-id="g7p3s3c33" data-path="src/pages/AlumniNetwork.tsx">
                        <GraduationCap className="w-4 h-4 text-gray-400" data-id="ilwi9brs7" data-path="src/pages/AlumniNetwork.tsx" />
                        <span data-id="seoqje01a" data-path="src/pages/AlumniNetwork.tsx">{alumni.department} • Class of {alumni.graduationYear}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm" data-id="7ay2958vi" data-path="src/pages/AlumniNetwork.tsx">
                        <MapPin className="w-4 h-4 text-gray-400" data-id="ljksk4yaj" data-path="src/pages/AlumniNetwork.tsx" />
                        <span data-id="bk94fzdxy" data-path="src/pages/AlumniNetwork.tsx">{alumni.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm" data-id="9oxvdahkb" data-path="src/pages/AlumniNetwork.tsx">
                        <Building className="w-4 h-4 text-gray-400" data-id="pvfkfdkcw" data-path="src/pages/AlumniNetwork.tsx" />
                        <span data-id="zrint9182" data-path="src/pages/AlumniNetwork.tsx">{alumni.experience} experience</span>
                      </div>
                    </div>
                    
                    <div className="mb-4" data-id="px84ieywb" data-path="src/pages/AlumniNetwork.tsx">
                      <p className="text-sm text-gray-600 line-clamp-3" data-id="dqtjq33nh" data-path="src/pages/AlumniNetwork.tsx">{alumni.bio}</p>
                    </div>
                    
                    <div className="mb-4" data-id="u7xd2ch7o" data-path="src/pages/AlumniNetwork.tsx">
                      <p className="text-xs font-medium text-gray-700 mb-2" data-id="fczxpc5uf" data-path="src/pages/AlumniNetwork.tsx">Skills:</p>
                      <div className="flex flex-wrap gap-1" data-id="pek6unqec" data-path="src/pages/AlumniNetwork.tsx">
                        {alumni.skills.slice(0, 3).map((skill, idx) =>
                      <Badge key={idx} variant="outline" className="text-xs" data-id="jzv1if2ji" data-path="src/pages/AlumniNetwork.tsx">{skill}</Badge>
                      )}
                        {alumni.skills.length > 3 &&
                      <Badge variant="outline" className="text-xs" data-id="vvqpnm3wa" data-path="src/pages/AlumniNetwork.tsx">+{alumni.skills.length - 3}</Badge>
                      }
                      </div>
                    </div>
                    
                    {alumni.mentoring &&
                  <div className="mb-4" data-id="wi6ce00sy" data-path="src/pages/AlumniNetwork.tsx">
                        <Badge className="bg-green-100 text-green-800" data-id="fr4co2glq" data-path="src/pages/AlumniNetwork.tsx">
                          Available for Mentorship
                        </Badge>
                        <p className="text-xs text-gray-500 mt-1" data-id="8eo35l0sp" data-path="src/pages/AlumniNetwork.tsx">Available: {alumni.availability}</p>
                      </div>
                  }
                    
                    <div className="flex gap-2" data-id="ol8ryqleo" data-path="src/pages/AlumniNetwork.tsx">
                      {user?.role === 'student' ?
                    <Button
                      size="sm"
                      className="flex-1"
                      onClick={() => openMessageDialog(alumni)} data-id="8epfesql7" data-path="src/pages/AlumniNetwork.tsx">

                          <MessageCircle className="w-3 h-3 mr-1" data-id="4txyeflvs" data-path="src/pages/AlumniNetwork.tsx" />
                          Message
                        </Button> :

                    <Button size="sm" className="flex-1" variant="outline" data-id="0qf11cnso" data-path="src/pages/AlumniNetwork.tsx">
                          <Users className="w-3 h-3 mr-1" data-id="m117jo6ts" data-path="src/pages/AlumniNetwork.tsx" />
                          Connect
                        </Button>
                    }
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {filteredAlumni.length === 0 &&
            <div className="text-center py-12" data-id="ger3wlst1" data-path="src/pages/AlumniNetwork.tsx">
                <p className="text-gray-500 text-lg" data-id="2xc36440f" data-path="src/pages/AlumniNetwork.tsx">No alumni found matching your criteria</p>
                <p className="text-gray-400 mt-2" data-id="flyq1uxay" data-path="src/pages/AlumniNetwork.tsx">Try adjusting your search or filters</p>
              </div>
            }
          </TabsContent>
          
          {/* Job Opportunities Tab */}
          <TabsContent value="opportunities" data-id="cuferpiur" data-path="src/pages/AlumniNetwork.tsx">
            <div className="space-y-6" data-id="uhgckbwdp" data-path="src/pages/AlumniNetwork.tsx">
              {jobOpenings.map((job) =>
              <Card key={job.id} className="hover:shadow-lg transition-all" data-id="9d4z5lbj1" data-path="src/pages/AlumniNetwork.tsx">
                  <CardContent className="p-6" data-id="g8kh29gd3" data-path="src/pages/AlumniNetwork.tsx">
                    <div className="flex justify-between items-start mb-4" data-id="sbfnj4dsc" data-path="src/pages/AlumniNetwork.tsx">
                      <div data-id="d2g3n9ri4" data-path="src/pages/AlumniNetwork.tsx">
                        <h3 className="text-xl font-bold mb-2" data-id="459b2yoyw" data-path="src/pages/AlumniNetwork.tsx">{job.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600" data-id="robrv3dv4" data-path="src/pages/AlumniNetwork.tsx">
                          <span className="flex items-center gap-1" data-id="u76jxvj0r" data-path="src/pages/AlumniNetwork.tsx">
                            <Building className="w-4 h-4" data-id="tbqcvn3w9" data-path="src/pages/AlumniNetwork.tsx" />
                            {job.company}
                          </span>
                          <span className="flex items-center gap-1" data-id="oi06l06hm" data-path="src/pages/AlumniNetwork.tsx">
                            <MapPin className="w-4 h-4" data-id="1o51eecel" data-path="src/pages/AlumniNetwork.tsx" />
                            {job.location}
                          </span>
                          <Badge variant={job.type === 'Internship' ? 'secondary' : 'default'} data-id="c7gukmddw" data-path="src/pages/AlumniNetwork.tsx">
                            {job.type}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right" data-id="jpyqqmbru" data-path="src/pages/AlumniNetwork.tsx">
                        <p className="text-sm text-gray-500" data-id="v8zaf3flf" data-path="src/pages/AlumniNetwork.tsx">Posted by</p>
                        <p className="font-medium" data-id="x7u34vv3n" data-path="src/pages/AlumniNetwork.tsx">{job.postedBy}</p>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4" data-id="u2893trhm" data-path="src/pages/AlumniNetwork.tsx">{job.description}</p>
                    
                    <div className="mb-4" data-id="3bw2vu9wy" data-path="src/pages/AlumniNetwork.tsx">
                      <p className="font-medium text-sm mb-2" data-id="bcey3ud8x" data-path="src/pages/AlumniNetwork.tsx">Requirements:</p>
                      <ul className="list-disc list-inside text-sm text-gray-600 space-y-1" data-id="bfefrv3ow" data-path="src/pages/AlumniNetwork.tsx">
                        {job.requirements.map((req, idx) =>
                      <li key={idx} data-id="22z6lwcpn" data-path="src/pages/AlumniNetwork.tsx">{req}</li>
                      )}
                      </ul>
                    </div>
                    
                    <div className="flex justify-between items-center" data-id="zw4hv03hd" data-path="src/pages/AlumniNetwork.tsx">
                      <div className="flex items-center gap-1 text-sm text-gray-500" data-id="0u2s5lgrh" data-path="src/pages/AlumniNetwork.tsx">
                        <Calendar className="w-4 h-4" data-id="o5zxritvf" data-path="src/pages/AlumniNetwork.tsx" />
                        Apply by: {new Date(job.applicationDeadline).toLocaleDateString()}
                      </div>
                      <Button data-id="da8puixou" data-path="src/pages/AlumniNetwork.tsx">
                        <Send className="w-4 h-4 mr-2" data-id="7g0cpid29" data-path="src/pages/AlumniNetwork.tsx" />
                        Apply Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Message Dialog */}
        <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog} data-id="q69avzz79" data-path="src/pages/AlumniNetwork.tsx">
          <DialogContent data-id="ml3hrh3x5" data-path="src/pages/AlumniNetwork.tsx">
            <DialogHeader data-id="7ufwadrgx" data-path="src/pages/AlumniNetwork.tsx">
              <DialogTitle data-id="1t5yrxts3" data-path="src/pages/AlumniNetwork.tsx">Send Message to {selectedAlumni?.name}</DialogTitle>
              <DialogDescription data-id="bo0un5lmm" data-path="src/pages/AlumniNetwork.tsx">
                Reach out for mentorship, career advice, or networking opportunities
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4" data-id="kgdtcs5mb" data-path="src/pages/AlumniNetwork.tsx">
              <div data-id="5lj6rj9n5" data-path="src/pages/AlumniNetwork.tsx">
                <Label htmlFor="subject" data-id="zqtxgd6z5" data-path="src/pages/AlumniNetwork.tsx">Subject</Label>
                <Input
                  id="subject"
                  value={messageSubject}
                  onChange={(e) => setMessageSubject(e.target.value)}
                  placeholder="Enter message subject" data-id="la0xs7g91" data-path="src/pages/AlumniNetwork.tsx" />

              </div>
              
              <div data-id="3d7wot392" data-path="src/pages/AlumniNetwork.tsx">
                <Label htmlFor="message" data-id="nvc55e8a5" data-path="src/pages/AlumniNetwork.tsx">Message</Label>
                <Textarea
                  id="message"
                  value={messageContent}
                  onChange={(e) => setMessageContent(e.target.value)}
                  placeholder="Write your message here..."
                  rows={5} data-id="2pqbsi6ko" data-path="src/pages/AlumniNetwork.tsx" />

              </div>
              
              <div className="flex justify-end gap-3" data-id="axm8jzoak" data-path="src/pages/AlumniNetwork.tsx">
                <Button variant="outline" onClick={() => setShowMessageDialog(false)} data-id="ndt0hhu68" data-path="src/pages/AlumniNetwork.tsx">
                  Cancel
                </Button>
                <Button onClick={handleSendMessage} data-id="50hssg5d8" data-path="src/pages/AlumniNetwork.tsx">
                  <Send className="w-4 h-4 mr-2" data-id="qv413mxv4" data-path="src/pages/AlumniNetwork.tsx" />
                  Send Message
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>);

}