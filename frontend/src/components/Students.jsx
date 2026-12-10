import { useState, useEffect, useRef } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import {
    getAllStudents,
    createStudent,
    updateStudentById,
    deleteStudentById
} from '../services/StudentApi'

const initialForm = {
    name: '',
    email: '',
    department: '',
    age: '',
    password: ''
}

function Students() {
    const [students, setStudents] = useState([])
    const [formData, setFormData] = useState(initialForm)
    const [imageFile, setImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState('')
    const [removeImage, setRemoveImage] = useState(false)
    const [editId, setEditId] = useState(null)
    const [editingImageUrl, setEditingImageUrl] = useState('')
    const [feedback, setFeedback] = useState({ type: '', text: '' })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const fileInputRef = useRef(null)

    const fetchStudents = async () => {
        try {
            const data = await getAllStudents()
            setStudents(data)
        } catch (error) {
            setFeedback({
                type: 'error',
                text: error.response?.data?.message || error.message
            })
        }
    }

    useEffect(() => {
        let isMounted = true
        getAllStudents()
            .then((data) => {
                if (isMounted) setStudents(data)
            })
            .catch((error) => {
                if (isMounted) {
                    setFeedback({
                        type: 'error',
                        text: error.response?.data?.message || error.message
                    })
                }
            })
        return () => {
            isMounted = false
        }
    }, [])

    useEffect(() => {
        return () => {
            if (imagePreview && imagePreview.startsWith('blob:')) {
                URL.revokeObjectURL(imagePreview)
            }
        }
    }, [imagePreview])

    const clearImageSelection = () => {
        if (imagePreview && imagePreview.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview)
        }
        setImageFile(null)
        setImagePreview('')
        setRemoveImage(false)
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleFileChange = (e) => {
        const selected = e.target.files?.[0] || null
        if (imagePreview && imagePreview.startsWith('blob:')) {
            URL.revokeObjectURL(imagePreview)
        }
        setImageFile(selected)
        setRemoveImage(false)
        setImagePreview(selected ? URL.createObjectURL(selected) : editingImageUrl)
    }

    const buildPayload = () => {
        if (imageFile || removeImage) {
            const payload = new FormData()
            payload.append('name', formData.name.trim())
            payload.append('email', formData.email.trim())
            payload.append('department', formData.department.trim())
            payload.append('age', String(formData.age))
            if (!editId || formData.password) {
                payload.append('password', formData.password)
            }
            if (imageFile) {
                payload.append('image', imageFile)
            } else if (removeImage) {
                payload.append('removeImage', 'true')
            }
            return payload
        }

        const { password, ...studentFields } = formData
        const payload = {
            ...studentFields,
            age: Number(formData.age)
        }
        if (!editId || password) {
            payload.password = password
        }
        return payload
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setFeedback({ type: '', text: '' })

        try {
            const payload = buildPayload()
            if (editId) {
                await updateStudentById(editId, payload)
                setFeedback({ type: 'success', text: 'Student updated successfully' })
            } else {
                await createStudent(payload)
                setFeedback({ type: 'success', text: 'Student created successfully' })
            }

            setFormData(initialForm)
            setEditId(null)
            setEditingImageUrl('')
            clearImageSelection()
            await fetchStudents()
        } catch (error) {
            setFeedback({
                type: 'error',
                text: error.response?.data?.message || error.message
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleCancel = () => {
        setFormData(initialForm)
        setEditId(null)
        setEditingImageUrl('')
        clearImageSelection()
        setFeedback({ type: '', text: '' })
    }

    const handleEdit = (student) => {
        setFormData({
            name: student.name,
            email: student.email,
            department: student.department,
            age: String(student.age),
            password: ''
        })
        setEditId(student._id)
        setEditingImageUrl(student.imageurl || '')
        setImageFile(null)
        setImagePreview(student.imageurl || '')
        setRemoveImage(false)
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    const handleDelete = async (id) => {
        try {
            await deleteStudentById(id)
            setFeedback({ type: 'success', text: 'Student deleted successfully' })
            if (editId === id) {
                handleCancel()
            }
            await fetchStudents()
        } catch (error) {
            setFeedback({
                type: 'error',
                text: error.response?.data?.message || error.message
            })
        }
    }

    return (
        <div className='p-6 flex flex-col gap-6'>
            <div className='flex flex-col gap-1'>
                <h1 className='text-2xl font-bold'>Students Management</h1>
                <p className='text-sm text-muted-foreground'>
                    Create, view, update, and delete student records with profile images.
                </p>
            </div>

            {feedback.text && (
                <p
                    role='status'
                    className={`rounded-md border px-3 py-2 text-sm ${
                        feedback.type === 'error'
                            ? 'border-red-300 bg-red-50 text-red-700'
                            : 'border-green-300 bg-green-50 text-green-700'
                    }`}
                >
                    {feedback.text}
                </p>
            )}

            <Card className='max-w-2xl'>
                <CardHeader>
                    <CardTitle>{editId ? 'Update Student' : 'Add Student'}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-name'>Name</Label>
                            <Input
                                id='student-name'
                                type='text'
                                name='name'
                                placeholder='Name'
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-email'>Email</Label>
                            <Input
                                id='student-email'
                                type='email'
                                name='email'
                                placeholder='Email'
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-department'>Department</Label>
                            <Input
                                id='student-department'
                                type='text'
                                name='department'
                                placeholder='Department'
                                value={formData.department}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-age'>Age</Label>
                            <Input
                                id='student-age'
                                type='number'
                                name='age'
                                placeholder='Age (18-50)'
                                value={formData.age}
                                onChange={handleChange}
                                min='18'
                                max='50'
                                required
                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-password'>
                                {editId ? 'New Password (optional)' : 'Password'}
                            </Label>
                            <Input
                                id='student-password'
                                type='password'
                                name='password'
                                placeholder={
                                    editId
                                        ? 'Leave blank to keep current password'
                                        : 'Password (at least 8 characters)'
                                }
                                value={formData.password}
                                onChange={handleChange}
                                minLength={8}
                                required={!editId}
                            />
                        </div>

                        <div className='flex flex-col gap-1'>
                            <Label htmlFor='student-image'>Profile Image</Label>
                            <Input
                                ref={fileInputRef}
                                id='student-image'
                                type='file'
                                accept='image/*'
                                onChange={handleFileChange}
                            />
                        </div>

                        {imagePreview && !removeImage && (
                            <div className='sm:col-span-2 flex items-center gap-3'>
                                <img
                                    src={imagePreview}
                                    alt='Preview'
                                    className='h-14 w-14 rounded-lg object-cover border'
                                />
                                <span className='text-xs text-muted-foreground'>
                                    {imageFile ? imageFile.name : 'Current image'}
                                </span>
                            </div>
                        )}

                        {editId && editingImageUrl && !imageFile && (
                            <label className='sm:col-span-2 flex items-center gap-2 text-sm'>
                                <input
                                    type='checkbox'
                                    checked={removeImage}
                                    onChange={(e) => setRemoveImage(e.target.checked)}
                                />
                                Remove current image
                            </label>
                        )}

                        <div className='sm:col-span-2 flex gap-2'>
                            <Button type='submit' disabled={isSubmitting}>
                                {isSubmitting
                                    ? 'Saving...'
                                    : editId
                                      ? 'Update Student'
                                      : 'Add Student'}
                            </Button>
                            {editId && (
                                <Button variant='secondary' type='button' onClick={handleCancel}>
                                    Cancel
                                </Button>
                            )}
                        </div>
                    </form>
                </CardContent>
            </Card>

            <div className='overflow-x-auto rounded-lg border bg-white'>
                <table className='w-full text-sm text-left'>
                    <thead className='bg-muted/50 border-b'>
                        <tr>
                            <th className='px-4 py-3 font-medium'>Image</th>
                            <th className='px-4 py-3 font-medium'>Name</th>
                            <th className='px-4 py-3 font-medium'>Email</th>
                            <th className='px-4 py-3 font-medium'>Department</th>
                            <th className='px-4 py-3 font-medium'>Age</th>
                            <th className='px-4 py-3 font-medium'>Actions</th>
                        </tr>
                    </thead>
                    <tbody className='divide-y'>
                        {students.length === 0 ? (
                            <tr>
                                <td colSpan={6} className='px-4 py-6 text-center text-muted-foreground'>
                                    No students found.
                                </td>
                            </tr>
                        ) : (
                            students.map((s) => (
                                <tr key={s._id}>
                                    <td className='px-4 py-3'>
                                        {s.imageurl ? (
                                            <img
                                                src={s.imageurl}
                                                alt={s.name}
                                                className='h-10 w-10 rounded-full object-cover border'
                                            />
                                        ) : (
                                            <div className='h-10 w-10 rounded-full bg-muted flex items-center justify-center text-xs font-semibold'>
                                                {s.name?.charAt(0)?.toUpperCase() || '?'}
                                            </div>
                                        )}
                                    </td>
                                    <td className='px-4 py-3 font-medium'>{s.name}</td>
                                    <td className='px-4 py-3'>{s.email}</td>
                                    <td className='px-4 py-3'>{s.department}</td>
                                    <td className='px-4 py-3'>{s.age}</td>
                                    <td className='px-4 py-3'>
                                        <div className='flex gap-2'>
                                            <Button
                                                variant='outline'
                                                size='sm'
                                                onClick={() => handleEdit(s)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant='destructive'
                                                size='sm'
                                                onClick={() => handleDelete(s._id)}
                                            >
                                                Delete
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Students
