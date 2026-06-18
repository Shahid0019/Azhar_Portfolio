'use client';
import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api';
import { Button } from '@/components/ui/button';

export default function ContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('');

  useEffect(() => {
    loadContacts();
  }, [filterStatus]);

  const loadContacts = async () => {
    try {
      const data = await apiClient.contacts.getContactSubmissions(filterStatus || undefined);
      setContacts(data || []);
    } catch (error) {
      console.error('[Frontend] Error loading contacts:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectContact = (contact: any) => {
    setSelectedId(contact._id);
    setSelectedContact(contact);
  };

  const handleStatusChange = async (newStatus: string) => {
    if (!selectedId) return;
    setUpdatingStatus(true);

    try {
      await apiClient.contacts.updateContactStatus(selectedId, newStatus);
      setSelectedContact({ ...selectedContact, status: newStatus });
      loadContacts();
    } catch (error) {
      console.error('[Frontend] Error updating status:', error);
      alert('Error updating status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDeleteContact = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;

    try {
      await apiClient.contacts.deleteContact(id);
      setSelectedId(null);
      setSelectedContact(null);
      loadContacts();
    } catch (error) {
      console.error('[Frontend] Error deleting contact:', error);
      alert('Error deleting contact');
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'reviewed':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'responded':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      default:
        return 'bg-foreground/20 text-foreground/60';
    }
  };

  return (
    <AdminLayoutWrapperNew>
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-secondary/30 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-light tracking-widest text-foreground">CONTACT INQUIRIES</h1>
              <p className="text-foreground/60 text-sm mt-1">Review and manage client inquiries</p>
            </div>
            <Link href="/admin/dashboard">
              <Button variant="outline" className="tracking-wider">
                Back
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="border-b border-border bg-secondary/30 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex gap-2">
          <button
            onClick={() => setFilterStatus('')}
            className={`px-4 py-2 rounded text-sm font-light tracking-wider transition-colors ${
              filterStatus === ''
                ? 'bg-foreground text-background'
                : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-4 py-2 rounded text-sm font-light tracking-wider transition-colors ${
              filterStatus === 'pending'
                ? 'bg-yellow-600 text-background'
                : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setFilterStatus('reviewed')}
            className={`px-4 py-2 rounded text-sm font-light tracking-wider transition-colors ${
              filterStatus === 'reviewed'
                ? 'bg-blue-600 text-background'
                : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
            }`}
          >
            Reviewed
          </button>
          <button
            onClick={() => setFilterStatus('responded')}
            className={`px-4 py-2 rounded text-sm font-light tracking-wider transition-colors ${
              filterStatus === 'responded'
                ? 'bg-green-600 text-background'
                : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
            }`}
          >
            Responded
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contacts List */}
          <div className="lg:col-span-1">
            <div className="bg-secondary/50 border border-border rounded overflow-hidden">
              {isLoading ? (
                <div className="p-8 text-center text-foreground/60">Loading...</div>
              ) : contacts.length === 0 ? (
                <div className="p-8 text-center text-foreground/60">No inquiries found</div>
              ) : (
                <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
                  {contacts.map((contact) => (
                    <div
                      key={contact._id}
                      onClick={() => handleSelectContact(contact)}
                      className={`p-4 cursor-pointer hover:bg-secondary/70 transition-colors ${
                        selectedId === contact._id ? 'bg-secondary/70 border-l-2 border-foreground' : ''
                      }`}
                    >
                      <p className="text-foreground font-light text-sm">{contact.name}</p>
                      <p className="text-foreground/60 text-xs mt-1 truncate">{contact.email}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-foreground/50 text-xs">{contact.projectType}</p>
                        <span className={`text-xs px-2 py-1 rounded border ${getStatusBadgeColor(contact.status)}`}>
                          {contact.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            {selectedContact ? (
              <div className="bg-secondary/50 border border-border rounded p-8">
                <div className="mb-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-2xl font-light tracking-widest text-foreground">{selectedContact.name}</h2>
                      <p className="text-foreground/60 text-sm mt-2">{selectedContact.email}</p>
                    </div>
                    <span className={`text-sm px-3 py-2 rounded border font-light ${getStatusBadgeColor(selectedContact.status)}`}>
                      {selectedContact.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-8 bg-secondary/50 rounded p-4">
                    <div>
                      <p className="text-foreground/60 text-xs font-light tracking-wider mb-1">PROJECT TYPE</p>
                      <p className="text-foreground text-sm">{selectedContact.projectType}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60 text-xs font-light tracking-wider mb-1">BUDGET</p>
                      <p className="text-foreground text-sm">{selectedContact.budget}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60 text-xs font-light tracking-wider mb-1">TIMELINE</p>
                      <p className="text-foreground text-sm">{selectedContact.timeline}</p>
                    </div>
                    <div>
                      <p className="text-foreground/60 text-xs font-light tracking-wider mb-1">SUBMITTED</p>
                      <p className="text-foreground text-sm">{new Date(selectedContact.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-foreground/60 text-xs font-light tracking-wider mb-3">MESSAGE</p>
                    <p className="text-foreground text-sm bg-secondary/50 rounded p-4 leading-relaxed">{selectedContact.message}</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-foreground/60 text-xs font-light tracking-wider mb-2">MARK AS</p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange('pending')}
                          disabled={updatingStatus}
                          className={`font-light tracking-wider ${
                            selectedContact.status === 'pending'
                              ? 'bg-yellow-600 text-background hover:bg-yellow-600/90'
                              : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
                          }`}
                        >
                          Pending
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange('reviewed')}
                          disabled={updatingStatus}
                          className={`font-light tracking-wider ${
                            selectedContact.status === 'reviewed'
                              ? 'bg-blue-600 text-background hover:bg-blue-600/90'
                              : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
                          }`}
                        >
                          Reviewed
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleStatusChange('responded')}
                          disabled={updatingStatus}
                          className={`font-light tracking-wider ${
                            selectedContact.status === 'responded'
                              ? 'bg-green-600 text-background hover:bg-green-600/90'
                              : 'bg-secondary/50 border border-border text-foreground hover:bg-secondary'
                          }`}
                        >
                          Responded
                        </Button>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleDeleteContact(selectedContact._id)}
                      className="w-full text-red-400 hover:bg-red-500/10 bg-secondary/50 border border-border font-light tracking-wider"
                    >
                      Delete Inquiry
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-secondary/50 border border-border rounded p-12 text-center">
                <p className="text-foreground/60 font-light">Select an inquiry to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
    </AdminLayoutWrapperNew>
  );
}
