import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import ReactMarkdown from "react-markdown"
import { ArrowLeft, Calendar, User, AlertCircle, CheckCircle, Clock, Tag } from "lucide-react"

export default function TicketDetailsPage() {
  const { id } = useParams()
  const [ticket, setTicket] = useState(null)
  const [loading, setLoading] = useState(true)

  const token = localStorage.getItem("token")

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/tickets/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const data = await res.json()
        if (res.ok) {
          setTicket(data.ticket)
        } else {
          alert(data.message || "Failed to fetch ticket")
        }
      } catch (err) {
        console.error(err)
        alert("Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchTicket()
  }, [id])

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "in progress":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "closed":
        return "bg-green-100 text-green-800 border-green-200"
      case "resolved":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200"
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "open":
        return <AlertCircle className="w-4 h-4" />
      case "in progress":
        return <Clock className="w-4 h-4" />
      case "closed":
      case "resolved":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <AlertCircle className="w-4 h-4" />
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        {/* Loading skeleton */}
        <div className="mb-6">
          <div className="h-4 bg-gray-200 rounded w-24 mb-4 animate-pulse"></div>
          <div className="h-8 bg-gray-200 rounded w-3/4 animate-pulse"></div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="space-y-6">
            <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6 animate-pulse"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!ticket) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Ticket Not Found</h3>
          <p className="text-gray-600 mb-6">The ticket you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header with back button */}
      <div className="mb-6">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Tickets
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Ticket Details</h1>
      </div>

      {/* Main ticket card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Header section */}
        <div className="p-8 border-b border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{ticket.title}</h2>
              <p className="text-gray-700 leading-relaxed">{ticket.description}</p>
            </div>

            {/* Status and Priority badges */}
            {ticket.status && (
              <div className="flex flex-wrap gap-3">
                <div
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${getStatusColor(ticket.status)}`}
                >
                  {getStatusIcon(ticket.status)}
                  <span className="ml-2">{ticket.status}</span>
                </div>
                {ticket.priority && (
                  <div
                    className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${getPriorityColor(ticket.priority)}`}
                  >
                    <Tag className="w-4 h-4 mr-2" />
                    {ticket.priority} Priority
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Metadata section */}
        {ticket.status && (
          <div className="p-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Additional Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left column */}
              <div className="space-y-4">
                {ticket.assignedTo && (
                  <div className="flex items-start space-x-3">
                    <User className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Assigned To</p>
                      <p className="text-sm text-gray-600">{ticket.assignedTo?.email}</p>
                    </div>
                  </div>
                )}

                {ticket.createdAt && (
                  <div className="flex items-start space-x-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Created</p>
                      <p className="text-sm text-gray-600">{new Date(ticket.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right column */}
              <div className="space-y-4">
                {ticket.relatedSkills?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-2">Related Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {ticket.relatedSkills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Helpful notes section */}
            {ticket.helpfulNotes && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="text-base font-semibold text-gray-900 mb-4">Helpful Notes</h4>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="prose prose-sm max-w-none text-gray-700">
                    <ReactMarkdown>{ticket.helpfulNotes}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
