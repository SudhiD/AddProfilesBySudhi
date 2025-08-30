from rest_framework.response import Response
from api.models import Profile
from api.serializer import ProfileSerializer
from rest_framework.views import APIView
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser


class ProfileView(APIView):
  parser_classes = [MultiPartParser, FormParser]

  def post(self, request, format=None):
    serializer = ProfileSerializer(data=request.data)
    if serializer.is_valid():
      serializer.save()
      return Response({'msg':'Resume Uploaded Successfully', 'status':'success', 'candidate':serializer.data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors)
  
  def get(self, request, format=None):
    candidates = Profile.objects.all()
    serializer = ProfileSerializer(candidates, many=True)
    return Response({'status':'success', 'candidates':serializer.data}, status=status.HTTP_200_OK)
