import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Download, FileText, BookOpen, ClipboardList, Star, Calendar, User, Upload, Plus } from 'lucide-react';
import Navigation from '@/components/Navigation';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const professorData: {[key: string]: any;} = {
  'sanil-gandhi': {
    name: 'Dr. Sanil Gandhi',
    designation: 'Professor & Head of Department',
    department: 'Computer Engineering',
    specialization: 'Data Structures, Algorithms, Machine Learning',
    experience: '4 years',
    rating: 4.8,
    email: 'sanil.gandhi@college.edu',
    phone: '+91 98765 43210',
    office: 'Room 304, Computer Engineering Building',
    courses: ['Data Structures', 'Algorithms', 'Machine Learning', 'Advanced Programming'],

    notes: [
    { title: 'Data Structures - Trees and Graphs', subject: 'Data Structures', uploadDate: '2024-01-15', downloads: 245, fileSize: '2.5 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Sorting Algorithms - Complete Guide', subject: 'Algorithms', uploadDate: '2024-01-10', downloads: 189, fileSize: '1.8 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Binary Search Tree Implementation', subject: 'Data Structures', uploadDate: '2024-01-08', downloads: 156, fileSize: '3.2 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Dynamic Programming Concepts', subject: 'Algorithms', uploadDate: '2024-01-05', downloads: 198, fileSize: '2.1 MB', type: 'PDF', uploadedBy: 'Professor' }],


    assignments: [
    { title: 'Implement Binary Search Tree', subject: 'Data Structures', dueDate: '2024-02-15', status: 'Active', submissions: 67, totalStudents: 75 },
    { title: 'Sorting Algorithms Comparison', subject: 'Algorithms', dueDate: '2024-02-10', status: 'Active', submissions: 52, totalStudents: 75 },
    { title: 'Graph Traversal Algorithms', subject: 'Data Structures', dueDate: '2024-02-05', status: 'Completed', submissions: 71, totalStudents: 75 },
    { title: 'Machine Learning Project Phase 1', subject: 'Machine Learning', dueDate: '2024-01-30', status: 'Completed', submissions: 45, totalStudents: 48 }],


    pastPapers: [
    { title: 'Data Structures Final Exam 2023', year: '2023', semester: 'Fall', subject: 'Data Structures', downloads: 345 },
    { title: 'Algorithms Mid-term 2023', year: '2023', semester: 'Spring', subject: 'Algorithms', downloads: 298 },
    { title: 'Machine Learning Final Project 2023', year: '2023', semester: 'Fall', subject: 'Machine Learning', downloads: 156 },
    { title: 'Data Structures Mid-term 2022', year: '2022', semester: 'Fall', subject: 'Data Structures', downloads: 267 }],


    referenceBooks: [
    { title: 'Introduction to Algorithms', author: 'Cormen, Leiserson, Rivest, Stein', isbn: '978-0262033848', subject: 'Algorithms' },
    { title: 'Data Structures and Algorithm Analysis in C++', author: 'Mark Allen Weiss', isbn: '978-0132847377', subject: 'Data Structures' },
    { title: 'Pattern Recognition and Machine Learning', author: 'Christopher Bishop', isbn: '978-0387310732', subject: 'Machine Learning' },
    { title: 'The Algorithm Design Manual', author: 'Steven Skiena', isbn: '978-1848000698', subject: 'Algorithms' }]

  },
  'pranali-bhosale': {
    name: 'Pranali Bhosale',
    designation: 'Assistant Professor',
    department: 'Computer Engineering',
    specialization: 'Database Management, Web Development',
    experience: '3 years',
    rating: 4.6,
    email: 'pranali.bhosale@college.edu',
    phone: '+91 98765 43211',
    office: 'Room 205, Computer Engineering Building',
    courses: ['Database Management', 'Web Development', 'Software Engineering'],

    notes: [
    { title: 'SQL Fundamentals and Advanced Queries', subject: 'Database Management', uploadDate: '2024-01-12', downloads: 198, fileSize: '2.8 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'React.js Complete Tutorial', subject: 'Web Development', uploadDate: '2024-01-09', downloads: 234, fileSize: '4.1 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Database Normalization Techniques', subject: 'Database Management', uploadDate: '2024-01-07', downloads: 167, fileSize: '1.9 MB', type: 'PDF', uploadedBy: 'Professor' }],


    assignments: [
    { title: 'E-commerce Database Design', subject: 'Database Management', dueDate: '2024-02-18', status: 'Active', submissions: 42, totalStudents: 55 },
    { title: 'React Portfolio Website', subject: 'Web Development', dueDate: '2024-02-12', status: 'Active', submissions: 38, totalStudents: 45 }],


    pastPapers: [
    { title: 'Database Management Final 2023', year: '2023', semester: 'Fall', subject: 'Database Management', downloads: 276 },
    { title: 'Web Development Project 2023', year: '2023', semester: 'Spring', subject: 'Web Development', downloads: 189 }],


    referenceBooks: [
    { title: 'Database System Concepts', author: 'Silberschatz, Galvin, Gagne', isbn: '978-0078022159', subject: 'Database Management' },
    { title: 'Learning Web Design', author: 'Jennifer Robbins', isbn: '978-1449319270', subject: 'Web Development' }]

  },
  'harsha-gaikwad': {
    name: 'Harsha Gaikwad',
    designation: 'Assistant Professor',
    department: 'Computer Engineering',
    specialization: 'Computer Networks, Cybersecurity',
    experience: '4 years',
    rating: 4.7,
    email: 'harsha.gaikwad@college.edu',
    phone: '+91 98765 43212',
    office: 'Room 208, Computer Engineering Building',
    courses: ['Computer Networks', 'Network Security', 'Operating Systems'],

    notes: [
    { title: 'TCP/IP Protocol Suite', subject: 'Computer Networks', uploadDate: '2024-01-14', downloads: 187, fileSize: '3.1 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Network Security Fundamentals', subject: 'Network Security', uploadDate: '2024-01-11', downloads: 156, fileSize: '2.7 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Operating System Concepts', subject: 'Operating Systems', uploadDate: '2024-01-08', downloads: 203, fileSize: '4.2 MB', type: 'PDF', uploadedBy: 'Professor' }],

    assignments: [
    { title: 'Network Protocol Implementation', subject: 'Computer Networks', dueDate: '2024-02-20', status: 'Active', submissions: 34, totalStudents: 42 },
    { title: 'Firewall Configuration Project', subject: 'Network Security', dueDate: '2024-02-16', status: 'Active', submissions: 28, totalStudents: 38 }],

    pastPapers: [
    { title: 'Computer Networks Final 2023', year: '2023', semester: 'Fall', subject: 'Computer Networks', downloads: 198 },
    { title: 'Network Security Mid-term 2023', year: '2023', semester: 'Spring', subject: 'Network Security', downloads: 167 }],

    referenceBooks: [
    { title: 'Computer Networks: A Systems Approach', author: 'Peterson & Davie', isbn: '978-0123850591', subject: 'Computer Networks' },
    { title: 'Network Security Essentials', author: 'William Stallings', isbn: '978-0134527338', subject: 'Network Security' }]
  },
  'rajesh-patil': {
    name: 'Dr. Rajesh Patil',
    designation: 'Professor',
    department: 'Mechanical Engineering',
    specialization: 'Thermodynamics, Heat Transfer',
    experience: '12 years',
    rating: 4.5,
    email: 'rajesh.patil@college.edu',
    phone: '+91 98765 43213',
    office: 'Room 102, Mechanical Engineering Building',
    courses: ['Thermodynamics', 'Heat Transfer', 'Fluid Mechanics'],

    notes: [
    { title: 'Thermodynamics First Law Applications', subject: 'Thermodynamics', uploadDate: '2024-01-13', downloads: 234, fileSize: '2.9 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Heat Transfer Mechanisms', subject: 'Heat Transfer', uploadDate: '2024-01-10', downloads: 198, fileSize: '3.4 MB', type: 'PDF', uploadedBy: 'Professor' },
    { title: 'Fluid Flow Analysis', subject: 'Fluid Mechanics', uploadDate: '2024-01-06', downloads: 176, fileSize: '2.8 MB', type: 'PDF', uploadedBy: 'Professor' }],

    assignments: [
    { title: 'Steam Cycle Analysis', subject: 'Thermodynamics', dueDate: '2024-02-17', status: 'Active', submissions: 45, totalStudents: 52 },
    { title: 'Heat Exchanger Design', subject: 'Heat Transfer', dueDate: '2024-02-14', status: 'Active', submissions: 38, totalStudents: 48 }],

    pastPapers: [
    { title: 'Thermodynamics Final 2023', year: '2023', semester: 'Fall', subject: 'Thermodynamics', downloads: 267 },
    { title: 'Heat Transfer Mid-term 2023', year: '2023', semester: 'Spring', subject: 'Heat Transfer', downloads: 189 }],

    referenceBooks: [
    { title: 'Thermodynamics: An Engineering Approach', author: 'Cengel & Boles', isbn: '978-0073398174', subject: 'Thermodynamics' },
    { title: 'Heat and Mass Transfer', author: 'Incropera & DeWitt', isbn: '978-0470501962', subject: 'Heat Transfer' }]
  }
};

export default function ProfessorProfile() {
  const { professorId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    subject: '',
    description: '',
    category: '',
    file: null as File | null,
    prn: ''
  });
  const [notes, setNotes] = useState(professorData[professorId as string]?.notes || []);

  const professor = professorData[professorId as string];

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // PRN Verification
    if (!user?.prn) {
      toast({
        title: "Authentication Required",
        description: "Please log in to upload notes.",
        variant: "destructive"
      });
      return;
    }

    if (uploadForm.prn !== user.prn) {
      toast({
        title: "PRN Verification Failed",
        description: "The PRN entered does not match your registered PRN.",
        variant: "destructive"
      });
      return;
    }

    if (!uploadForm.title || !uploadForm.subject || !uploadForm.file || !uploadForm.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Create new note entry
    const newNote = {
      title: uploadForm.title,
      subject: uploadForm.subject,
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0,
      fileSize: `${(uploadForm.file.size / (1024 * 1024)).toFixed(1)} MB`,
      type: uploadForm.file.type.includes('pdf') ? 'PDF' : 'Document',
      uploadedBy: `${user.name} (${user.prn})`,
      description: uploadForm.description,
      category: uploadForm.category,
      status: 'Pending Review'
    };

    // Add to notes list
    setNotes((prev) => [newNote, ...prev]);

    toast({
      title: "Notes Uploaded Successfully!",
      description: "Your notes have been submitted for review by the professor."
    });

    // Reset form
    setUploadForm({
      title: '',
      subject: '',
      description: '',
      category: '',
      file: null,
      prn: ''
    });
    setUploadDialogOpen(false);
  };

  if (!professor) {
    return (
      <div className="min-h-screen bg-gray-50" data-id="y9m25tykl" data-path="src/pages/ProfessorProfile.tsx">
        <Navigation data-id="ucp98hpgk" data-path="src/pages/ProfessorProfile.tsx" />
        <div className="max-w-7xl mx-auto p-6" data-id="eojj8ttki" data-path="src/pages/ProfessorProfile.tsx">
          <div className="text-center" data-id="9hwh5xzbd" data-path="src/pages/ProfessorProfile.tsx">
            <h1 className="text-2xl font-bold text-gray-900" data-id="41b9unot2" data-path="src/pages/ProfessorProfile.tsx">Professor not found</h1>
            <Button onClick={() => navigate('/elearning')} className="mt-4" data-id="fwr6ncev5" data-path="src/pages/ProfessorProfile.tsx">
              <ArrowLeft className="w-4 h-4 mr-2" data-id="jzq90ycql" data-path="src/pages/ProfessorProfile.tsx" />
              Back to E-Learning
            </Button>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-gray-50" data-id="ui4ssxrup" data-path="src/pages/ProfessorProfile.tsx">
      <Navigation data-id="k9ctoc5ly" data-path="src/pages/ProfessorProfile.tsx" />
      
      <div className="max-w-7xl mx-auto p-6" data-id="ei5tan70k" data-path="src/pages/ProfessorProfile.tsx">
        {/* Header */}
        <div className="mb-8" data-id="9q2nuoedy" data-path="src/pages/ProfessorProfile.tsx">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="mb-4" data-id="519eyfojp" data-path="src/pages/ProfessorProfile.tsx">

            <ArrowLeft className="w-4 h-4 mr-2" data-id="s0it41n9y" data-path="src/pages/ProfessorProfile.tsx" />
            Back
          </Button>
        </div>

        {/* Professor Info Card */}
        <Card className="mb-8" data-id="q5d43ao90" data-path="src/pages/ProfessorProfile.tsx">
          <CardContent className="p-8" data-id="vqpaug35k" data-path="src/pages/ProfessorProfile.tsx">
            <div className="flex items-start gap-8" data-id="wlu76ljhn" data-path="src/pages/ProfessorProfile.tsx">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center" data-id="fi7z8zpun" data-path="src/pages/ProfessorProfile.tsx">
                <span className="text-4xl font-bold text-white" data-id="7ksni100l" data-path="src/pages/ProfessorProfile.tsx">
                  {professor.name.split(' ').map((n: string) => n[0]).join('')}
                </span>
              </div>
              
              <div className="flex-1" data-id="1nimnsxkp" data-path="src/pages/ProfessorProfile.tsx">
                <div className="flex items-center gap-4 mb-4" data-id="kqwchy0k9" data-path="src/pages/ProfessorProfile.tsx">
                  <h1 className="text-3xl font-bold text-gray-900" data-id="tp06gc5ny" data-path="src/pages/ProfessorProfile.tsx">{professor.name}</h1>
                  <div className="flex items-center gap-1" data-id="ohpgehur9" data-path="src/pages/ProfessorProfile.tsx">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" data-id="04iwiglqb" data-path="src/pages/ProfessorProfile.tsx" />
                    <span className="text-lg font-medium" data-id="50utvfyt5" data-path="src/pages/ProfessorProfile.tsx">{professor.rating}</span>
                  </div>
                </div>
                
                <p className="text-xl text-gray-600 mb-2" data-id="qhh71sb5k" data-path="src/pages/ProfessorProfile.tsx">{professor.designation}</p>
                <p className="text-lg text-gray-700 mb-4" data-id="7uysy9md5" data-path="src/pages/ProfessorProfile.tsx">{professor.department}</p>
                
                <div className="mb-4" data-id="gswtewh3t" data-path="src/pages/ProfessorProfile.tsx">
                  <h3 className="font-semibold text-gray-800 mb-2" data-id="zlok0p2if" data-path="src/pages/ProfessorProfile.tsx">Specialization:</h3>
                  <p className="text-gray-600" data-id="wzvlmp2f5" data-path="src/pages/ProfessorProfile.tsx">{professor.specialization}</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 mb-6" data-id="fqqe3qse1" data-path="src/pages/ProfessorProfile.tsx">
                  <div data-id="1tyuc0ber" data-path="src/pages/ProfessorProfile.tsx">
                    <p className="text-sm font-medium text-gray-600" data-id="83qlbb0dr" data-path="src/pages/ProfessorProfile.tsx">Experience</p>
                    <p className="text-lg font-semibold" data-id="n6jkzmeiw" data-path="src/pages/ProfessorProfile.tsx">{professor.experience}</p>
                  </div>
                  <div data-id="5kij8sjtb" data-path="src/pages/ProfessorProfile.tsx">
                    <p className="text-sm font-medium text-gray-600" data-id="a6ddal65k" data-path="src/pages/ProfessorProfile.tsx">Email</p>
                    <p className="text-sm text-blue-600" data-id="lyxaphmng" data-path="src/pages/ProfessorProfile.tsx">{professor.email}</p>
                  </div>
                  <div data-id="gpdsn49ln" data-path="src/pages/ProfessorProfile.tsx">
                    <p className="text-sm font-medium text-gray-600" data-id="ockdwiwi5" data-path="src/pages/ProfessorProfile.tsx">Office</p>
                    <p className="text-sm" data-id="zy4n3d03d" data-path="src/pages/ProfessorProfile.tsx">{professor.office}</p>
                  </div>
                </div>
                
                <div data-id="marqsilhd" data-path="src/pages/ProfessorProfile.tsx">
                  <p className="text-sm font-medium text-gray-600 mb-2" data-id="np3e5dyi6" data-path="src/pages/ProfessorProfile.tsx">Courses Teaching:</p>
                  <div className="flex flex-wrap gap-2" data-id="acgmqkatx" data-path="src/pages/ProfessorProfile.tsx">
                    {professor.courses.map((course: string, idx: number) =>
                    <Badge key={idx} variant="outline" data-id="qi7998gvg" data-path="src/pages/ProfessorProfile.tsx">{course}</Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content Tabs */}
        <Tabs defaultValue="notes" className="space-y-6" data-id="pdm23s064" data-path="src/pages/ProfessorProfile.tsx">
          <TabsList className="grid w-full grid-cols-4" data-id="c8pbnv75q" data-path="src/pages/ProfessorProfile.tsx">
            <TabsTrigger value="notes" data-id="vuuart6qj" data-path="src/pages/ProfessorProfile.tsx">Notes & Materials</TabsTrigger>
            <TabsTrigger value="assignments" data-id="wiifu2vjz" data-path="src/pages/ProfessorProfile.tsx">Assignments</TabsTrigger>
            <TabsTrigger value="papers" data-id="27tea0q6i" data-path="src/pages/ProfessorProfile.tsx">Past Papers</TabsTrigger>
            <TabsTrigger value="books" data-id="8bnrscjdq" data-path="src/pages/ProfessorProfile.tsx">Reference Books</TabsTrigger>
          </TabsList>
          
          {/* Notes Tab */}
          <TabsContent value="notes" data-id="ppgh2hysl" data-path="src/pages/ProfessorProfile.tsx">
            <Card data-id="f00aixltk" data-path="src/pages/ProfessorProfile.tsx">
              <CardHeader data-id="fyre2vvsk" data-path="src/pages/ProfessorProfile.tsx">
                <div className="flex items-center justify-between" data-id="ph1mt25rx" data-path="src/pages/ProfessorProfile.tsx">
                  <div data-id="g9ldisiva" data-path="src/pages/ProfessorProfile.tsx">
                    <CardTitle className="flex items-center gap-2" data-id="ekdi7x1vk" data-path="src/pages/ProfessorProfile.tsx">
                      <FileText className="w-5 h-5" data-id="h5bjn2phy" data-path="src/pages/ProfessorProfile.tsx" />
                      Study Notes & Materials
                    </CardTitle>
                    <CardDescription data-id="ddbvtp908" data-path="src/pages/ProfessorProfile.tsx">Download lecture notes and study materials</CardDescription>
                  </div>
                  {user?.role === 'student' &&
                  <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen} data-id="kik7pw7vi" data-path="src/pages/ProfessorProfile.tsx">
                      <DialogTrigger asChild data-id="mtsyxuhw8" data-path="src/pages/ProfessorProfile.tsx">
                        <Button className="bg-blue-600 hover:bg-blue-700" data-id="jvlhyhfh6" data-path="src/pages/ProfessorProfile.tsx">
                          <Upload className="w-4 h-4 mr-2" data-id="ea1bu9e0j" data-path="src/pages/ProfessorProfile.tsx" />
                          Upload Notes
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md" data-id="pj91kgqi9" data-path="src/pages/ProfessorProfile.tsx">
                        <DialogHeader data-id="5w0dwb13t" data-path="src/pages/ProfessorProfile.tsx">
                          <DialogTitle data-id="kqnvtwv1x" data-path="src/pages/ProfessorProfile.tsx">Upload Study Notes</DialogTitle>
                          <DialogDescription data-id="1gvjmn460" data-path="src/pages/ProfessorProfile.tsx">
                            Share your notes with other students. All uploads require PRN verification.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleUploadSubmit} className="space-y-4" data-id="71rsa1ujl" data-path="src/pages/ProfessorProfile.tsx">
                          <div data-id="pto2u381p" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="prn" data-id="rsmdoqn36" data-path="src/pages/ProfessorProfile.tsx">PRN Verification *</Label>
                            <Input
                            id="prn"
                            type="text"
                            placeholder="Enter your PRN"
                            value={uploadForm.prn}
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, prn: e.target.value }))}
                            required data-id="938zsfr2v" data-path="src/pages/ProfessorProfile.tsx" />

                          </div>
                          <div data-id="8vjofos69" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="title" data-id="baugqi19r" data-path="src/pages/ProfessorProfile.tsx">Note Title *</Label>
                            <Input
                            id="title"
                            type="text"
                            placeholder="e.g., Data Structures Chapter 5"
                            value={uploadForm.title}
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, title: e.target.value }))}
                            required data-id="xgn1cwnck" data-path="src/pages/ProfessorProfile.tsx" />

                          </div>
                          <div data-id="mb3bqahvz" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="subject" data-id="yt75xurhq" data-path="src/pages/ProfessorProfile.tsx">Subject *</Label>
                            <Select onValueChange={(value) => setUploadForm((prev) => ({ ...prev, subject: value }))} data-id="1n2mfbd3h" data-path="src/pages/ProfessorProfile.tsx">
                              <SelectTrigger data-id="nv2ostqfe" data-path="src/pages/ProfessorProfile.tsx">
                                <SelectValue placeholder="Select subject" data-id="mquk4y6zu" data-path="src/pages/ProfessorProfile.tsx" />
                              </SelectTrigger>
                              <SelectContent data-id="q9qtynhb7" data-path="src/pages/ProfessorProfile.tsx">
                                {professor.courses.map((course: string) =>
                              <SelectItem key={course} value={course} data-id="zqn0hv6u4" data-path="src/pages/ProfessorProfile.tsx">{course}</SelectItem>
                              )}
                              </SelectContent>
                            </Select>
                          </div>
                          <div data-id="hwefzi5vb" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="category" data-id="2sc1rymyb" data-path="src/pages/ProfessorProfile.tsx">Category *</Label>
                            <Select onValueChange={(value) => setUploadForm((prev) => ({ ...prev, category: value }))} data-id="mxzkj638q" data-path="src/pages/ProfessorProfile.tsx">
                              <SelectTrigger data-id="whvm428xg" data-path="src/pages/ProfessorProfile.tsx">
                                <SelectValue placeholder="Select category" data-id="wumf0bfw8" data-path="src/pages/ProfessorProfile.tsx" />
                              </SelectTrigger>
                              <SelectContent data-id="nmk40kjug" data-path="src/pages/ProfessorProfile.tsx">
                                <SelectItem value="lecture-notes" data-id="ipxrv920k" data-path="src/pages/ProfessorProfile.tsx">Lecture Notes</SelectItem>
                                <SelectItem value="assignments" data-id="037rxpwuy" data-path="src/pages/ProfessorProfile.tsx">Assignment Solutions</SelectItem>
                                <SelectItem value="study-guides" data-id="8nkk6cg8r" data-path="src/pages/ProfessorProfile.tsx">Study Guides</SelectItem>
                                <SelectItem value="practice-problems" data-id="5e9e6exiz" data-path="src/pages/ProfessorProfile.tsx">Practice Problems</SelectItem>
                                <SelectItem value="project-examples" data-id="ys50o7k48" data-path="src/pages/ProfessorProfile.tsx">Project Examples</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div data-id="6lx9kw3kl" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="description" data-id="evql8pwst" data-path="src/pages/ProfessorProfile.tsx">Description</Label>
                            <Textarea
                            id="description"
                            placeholder="Brief description of the content..."
                            value={uploadForm.description}
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, description: e.target.value }))}
                            rows={3} data-id="wqj98gzvi" data-path="src/pages/ProfessorProfile.tsx" />

                          </div>
                          <div data-id="xg8ejp5km" data-path="src/pages/ProfessorProfile.tsx">
                            <Label htmlFor="file" data-id="w0jshthdq" data-path="src/pages/ProfessorProfile.tsx">File Upload *</Label>
                            <Input
                            id="file"
                            type="file"
                            accept=".pdf,.doc,.docx,.ppt,.pptx"
                            onChange={(e) => setUploadForm((prev) => ({ ...prev, file: e.target.files?.[0] || null }))}
                            required data-id="uac0jhql2" data-path="src/pages/ProfessorProfile.tsx" />

                          </div>
                          <div className="flex gap-2" data-id="pyh8nwl2h" data-path="src/pages/ProfessorProfile.tsx">
                            <Button type="submit" className="flex-1" data-id="nw907g4dr" data-path="src/pages/ProfessorProfile.tsx">
                              <Upload className="w-4 h-4 mr-2" data-id="6kw44dmdc" data-path="src/pages/ProfessorProfile.tsx" />
                              Upload
                            </Button>
                            <Button type="button" variant="outline" onClick={() => setUploadDialogOpen(false)} data-id="nqfse7bel" data-path="src/pages/ProfessorProfile.tsx">
                              Cancel
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  }
                </div>
              </CardHeader>
              <CardContent data-id="ztqvk6tv6" data-path="src/pages/ProfessorProfile.tsx">
                <div className="space-y-4" data-id="vvegfkxj3" data-path="src/pages/ProfessorProfile.tsx">
                  {notes.map((note: any, index: number) =>
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-id="gm5jtl9nc" data-path="src/pages/ProfessorProfile.tsx">
                      <div className="flex items-center gap-4" data-id="x82w1eccs" data-path="src/pages/ProfessorProfile.tsx">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      note.uploadedBy === 'Professor' ? 'bg-blue-100' : 'bg-green-100'}`
                      } data-id="37csxfdxp" data-path="src/pages/ProfessorProfile.tsx">
                          <FileText className={`w-6 h-6 ${
                        note.uploadedBy === 'Professor' ? 'text-blue-600' : 'text-green-600'}`
                        } data-id="0nu91oio3" data-path="src/pages/ProfessorProfile.tsx" />
                        </div>
                        <div data-id="v6ob0ayx6" data-path="src/pages/ProfessorProfile.tsx">
                          <h4 className="font-semibold" data-id="z8xx9z1he" data-path="src/pages/ProfessorProfile.tsx">{note.title}</h4>
                          <p className="text-sm text-gray-600" data-id="z20l3jskc" data-path="src/pages/ProfessorProfile.tsx">{note.subject} • {note.fileSize}</p>
                          <div className="flex items-center gap-4 mt-1" data-id="tb7f6ub5z" data-path="src/pages/ProfessorProfile.tsx">
                            <span className="text-xs text-gray-500" data-id="870cu7zgy" data-path="src/pages/ProfessorProfile.tsx">
                              <Calendar className="w-3 h-3 inline mr-1" data-id="uaxaom8ul" data-path="src/pages/ProfessorProfile.tsx" />
                              {new Date(note.uploadDate).toLocaleDateString()}
                            </span>
                            <span className="text-xs text-gray-500" data-id="mmmnmlf1k" data-path="src/pages/ProfessorProfile.tsx">
                              <Download className="w-3 h-3 inline mr-1" data-id="dlem732wz" data-path="src/pages/ProfessorProfile.tsx" />
                              {note.downloads} downloads
                            </span>
                            {note.uploadedBy !== 'Professor' &&
                          <Badge variant="outline" className="text-xs" data-id="8yvbcikln" data-path="src/pages/ProfessorProfile.tsx">
                                Student Upload
                              </Badge>
                          }
                            {note.status &&
                          <Badge variant="secondary" className="text-xs" data-id="nkkldjr96" data-path="src/pages/ProfessorProfile.tsx">
                                {note.status}
                              </Badge>
                          }
                          </div>
                          {note.uploadedBy !== 'Professor' &&
                        <p className="text-xs text-gray-500 mt-1" data-id="lbw0uwj0s" data-path="src/pages/ProfessorProfile.tsx">
                              Uploaded by: {note.uploadedBy}
                            </p>
                        }
                        </div>
                      </div>
                      <Button size="sm" data-id="dsfzbw4n2" data-path="src/pages/ProfessorProfile.tsx">
                        <Download className="w-4 h-4 mr-2" data-id="z5bmrnsaj" data-path="src/pages/ProfessorProfile.tsx" />
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Assignments Tab */}
          <TabsContent value="assignments" data-id="79rmd3xgy" data-path="src/pages/ProfessorProfile.tsx">
            <Card data-id="acaihqpog" data-path="src/pages/ProfessorProfile.tsx">
              <CardHeader data-id="dhdbpiqyp" data-path="src/pages/ProfessorProfile.tsx">
                <CardTitle className="flex items-center gap-2" data-id="n3t1exa5f" data-path="src/pages/ProfessorProfile.tsx">
                  <ClipboardList className="w-5 h-5" data-id="uq8bmvkrh" data-path="src/pages/ProfessorProfile.tsx" />
                  Assignments & Projects
                </CardTitle>
                <CardDescription data-id="xm9r791sy" data-path="src/pages/ProfessorProfile.tsx">Current and past assignments with submission details</CardDescription>
              </CardHeader>
              <CardContent data-id="q1obqjbf4" data-path="src/pages/ProfessorProfile.tsx">
                <div className="space-y-4" data-id="lceyysxe8" data-path="src/pages/ProfessorProfile.tsx">
                  {professor.assignments.map((assignment: any, index: number) =>
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-id="wxexwpkot" data-path="src/pages/ProfessorProfile.tsx">
                      <div className="flex items-center gap-4" data-id="p5ugnv0fp" data-path="src/pages/ProfessorProfile.tsx">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      assignment.status === 'Active' ? 'bg-green-100' : 'bg-gray-100'}`
                      } data-id="tisx8j9sl" data-path="src/pages/ProfessorProfile.tsx">
                          <ClipboardList className={`w-6 h-6 ${
                        assignment.status === 'Active' ? 'text-green-600' : 'text-gray-600'}`
                        } data-id="6ynd1miyg" data-path="src/pages/ProfessorProfile.tsx" />
                        </div>
                        <div data-id="bit02l2v2" data-path="src/pages/ProfessorProfile.tsx">
                          <h4 className="font-semibold" data-id="4l7cc0sxo" data-path="src/pages/ProfessorProfile.tsx">{assignment.title}</h4>
                          <p className="text-sm text-gray-600" data-id="tmcl1ht0o" data-path="src/pages/ProfessorProfile.tsx">{assignment.subject}</p>
                          <div className="flex items-center gap-4 mt-1" data-id="ic457335x" data-path="src/pages/ProfessorProfile.tsx">
                            <span className="text-xs text-gray-500" data-id="1dw170opj" data-path="src/pages/ProfessorProfile.tsx">
                              Due: {new Date(assignment.dueDate).toLocaleDateString()}
                            </span>
                            <span className="text-xs text-gray-500" data-id="7o50se8n7" data-path="src/pages/ProfessorProfile.tsx">
                              {assignment.submissions}/{assignment.totalStudents} submitted
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2" data-id="r86lczcav" data-path="src/pages/ProfessorProfile.tsx">
                        <Badge variant={assignment.status === 'Active' ? 'default' : 'secondary'} data-id="kg2bt1flr" data-path="src/pages/ProfessorProfile.tsx">
                          {assignment.status}
                        </Badge>
                        <Button size="sm" variant="outline" data-id="2hs7w28ov" data-path="src/pages/ProfessorProfile.tsx">
                          View Details
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Past Papers Tab */}
          <TabsContent value="papers" data-id="mzcadjl8t" data-path="src/pages/ProfessorProfile.tsx">
            <Card data-id="qzpzej00y" data-path="src/pages/ProfessorProfile.tsx">
              <CardHeader data-id="l5or376hp" data-path="src/pages/ProfessorProfile.tsx">
                <CardTitle className="flex items-center gap-2" data-id="izdd8niet" data-path="src/pages/ProfessorProfile.tsx">
                  <FileText className="w-5 h-5" data-id="f5u4ymt7m" data-path="src/pages/ProfessorProfile.tsx" />
                  Previous Year Question Papers
                </CardTitle>
                <CardDescription data-id="mq00jyhsr" data-path="src/pages/ProfessorProfile.tsx">Download past examination papers for practice</CardDescription>
              </CardHeader>
              <CardContent data-id="e9tn093jr" data-path="src/pages/ProfessorProfile.tsx">
                <div className="space-y-4" data-id="srwotmczq" data-path="src/pages/ProfessorProfile.tsx">
                  {professor.pastPapers.map((paper: any, index: number) =>
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-id="5orz89vxv" data-path="src/pages/ProfessorProfile.tsx">
                      <div className="flex items-center gap-4" data-id="axzw1r6rm" data-path="src/pages/ProfessorProfile.tsx">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center" data-id="ode99s45o" data-path="src/pages/ProfessorProfile.tsx">
                          <FileText className="w-6 h-6 text-purple-600" data-id="7gaojjn2j" data-path="src/pages/ProfessorProfile.tsx" />
                        </div>
                        <div data-id="mroel98jy" data-path="src/pages/ProfessorProfile.tsx">
                          <h4 className="font-semibold" data-id="rypw7rhwc" data-path="src/pages/ProfessorProfile.tsx">{paper.title}</h4>
                          <p className="text-sm text-gray-600" data-id="fkpq0q1z2" data-path="src/pages/ProfessorProfile.tsx">{paper.subject} • {paper.year} {paper.semester}</p>
                          <span className="text-xs text-gray-500" data-id="9mx0hef2y" data-path="src/pages/ProfessorProfile.tsx">
                            <Download className="w-3 h-3 inline mr-1" data-id="p04za1y0g" data-path="src/pages/ProfessorProfile.tsx" />
                            {paper.downloads} downloads
                          </span>
                        </div>
                      </div>
                      <Button size="sm" data-id="xpgirnwmo" data-path="src/pages/ProfessorProfile.tsx">
                        <Download className="w-4 h-4 mr-2" data-id="bt6zxgbpg" data-path="src/pages/ProfessorProfile.tsx" />
                        Download
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          {/* Reference Books Tab */}
          <TabsContent value="books" data-id="4sjjxnozh" data-path="src/pages/ProfessorProfile.tsx">
            <Card data-id="7jchhlj1j" data-path="src/pages/ProfessorProfile.tsx">
              <CardHeader data-id="z5o1nc9o9" data-path="src/pages/ProfessorProfile.tsx">
                <CardTitle className="flex items-center gap-2" data-id="9so97yqkk" data-path="src/pages/ProfessorProfile.tsx">
                  <BookOpen className="w-5 h-5" data-id="ung3f471h" data-path="src/pages/ProfessorProfile.tsx" />
                  Recommended Reference Books
                </CardTitle>
                <CardDescription data-id="x9einh2fu" data-path="src/pages/ProfessorProfile.tsx">Essential books for comprehensive understanding of subjects</CardDescription>
              </CardHeader>
              <CardContent data-id="ml14bq9aw" data-path="src/pages/ProfessorProfile.tsx">
                <div className="space-y-4" data-id="2e06zlv0b" data-path="src/pages/ProfessorProfile.tsx">
                  {professor.referenceBooks.map((book: any, index: number) =>
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg" data-id="qv4jvz6if" data-path="src/pages/ProfessorProfile.tsx">
                      <div className="flex items-center gap-4" data-id="h1ztv18z8" data-path="src/pages/ProfessorProfile.tsx">
                        <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center" data-id="9gvtl0h3t" data-path="src/pages/ProfessorProfile.tsx">
                          <BookOpen className="w-6 h-6 text-orange-600" data-id="xtvt68m2a" data-path="src/pages/ProfessorProfile.tsx" />
                        </div>
                        <div data-id="z1jca79rp" data-path="src/pages/ProfessorProfile.tsx">
                          <h4 className="font-semibold" data-id="gkuy56eer" data-path="src/pages/ProfessorProfile.tsx">{book.title}</h4>
                          <p className="text-sm text-gray-600" data-id="n16na29ri" data-path="src/pages/ProfessorProfile.tsx">by {book.author}</p>
                          <div className="flex items-center gap-4 mt-1" data-id="ipq52i9dd" data-path="src/pages/ProfessorProfile.tsx">
                            <span className="text-xs text-gray-500" data-id="5cne02tav" data-path="src/pages/ProfessorProfile.tsx">ISBN: {book.isbn}</span>
                            <Badge variant="outline" className="text-xs" data-id="ew9pft36h" data-path="src/pages/ProfessorProfile.tsx">{book.subject}</Badge>
                          </div>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" data-id="g6ibbf22m" data-path="src/pages/ProfessorProfile.tsx">
                        Find Online
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>);

}